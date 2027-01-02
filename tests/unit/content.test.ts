import { editorialRoutes } from '../../src/data/editorial-routes';
import test from 'node:test';
import assert from 'node:assert/strict';
import lineupSource from '../../src/data/lineups/lineups-free.json';
import updateSource from '../../src/data/updates/updates.json';
import { pages } from '../../src/data/pages';
import { MAP_ORDER, lineups } from '../../src/data/lineups';
import { updates } from '../../src/data/updates';
import {
  GRENADE_ORDER,
  groupLineupCards,
  mapGroups,
  parseLineupSnapshot,
  popularLandingSpots,
  smokeSummary,
  typeMapLinks,
} from '../../src/lib/content/lineups';
import {
  groupUpdates,
  niceDate,
  parseUpdates,
} from '../../src/lib/content/updates';
import { assertIsoDate, validatePages } from '../../src/lib/content/validation';

test('the migrated registry contains every generated route once', () => {
  assert.equal(pages.length, 23 + editorialRoutes.length);
  assert.equal(new Set(pages.map((page) => page.slug)).size, pages.length);
  assert.doesNotThrow(() => validatePages(pages));
  assert.throws(() => validatePages([pages[0]!, pages[0]!]), /duplicate route/);
});

test('route and content contracts reject unsafe or incomplete data', () => {
  assert.throws(
    () => validatePages([{ ...pages[0]!, slug: '../escape/' }]),
    /slug/,
  );
  assert.throws(
    () => validatePages([{ ...pages[0]!, description: '' }]),
    /description/,
  );
  assert.throws(
    () =>
      validatePages([{ ...pages[0]!, h1: '<img src=x onerror="alert(1)">' }]),
    /executable markup/,
  );
  assert.throws(
    () => validatePages([{ ...pages[0]!, article: true, updated: undefined }]),
    /editorial date/,
  );
  assert.throws(
    () =>
      validatePages([
        { ...pages[0]!, published: '2026-12-22', updated: '2026-11-26' },
      ]),
    /published date/,
  );
});

test('calendar dates reject rollovers instead of accepting Date.parse normalization', () => {
  assert.doesNotThrow(() => assertIsoDate('2024-02-29', 'test'));
  assert.throws(() => assertIsoDate('2026-02-29', 'test'), /calendar date/);
  assert.throws(() => assertIsoDate('2026-13-01', 'test'), /calendar date/);
  assert.equal(niceDate('2026-11-23'), 'November 23, 2026');
});

test('all free lineup rows are preserved while paid totals remain counts', () => {
  assert.equal(
    Object.values(lineups.maps).reduce((sum, map) => sum + map.free, 0),
    401,
  );
  for (const map of Object.values(lineups.maps)) {
    assert.equal(map.free, map.lineups.length);
    assert.ok(map.total >= map.free);
    assert.equal(
      mapGroups(map).reduce((sum, side) => sum + side.count, 0),
      map.free,
    );
  }
});

test('grenade type pages link every map that has the type, with its full free count', () => {
  const byType = GRENADE_ORDER.map((type) => ({
    type,
    links: typeMapLinks(lineups.maps, type),
  }));
  const total = (links: { count: number }[]) =>
    links.reduce((sum, link) => sum + link.count, 0);
  assert.equal(
    byType.reduce((sum, { links }) => sum + total(links), 0),
    401,
  );
  assert.equal(total(byType.find(({ type }) => type === 'smoke')!.links), 137);
  for (const { type, links } of byType)
    for (const [slug, map] of Object.entries(lineups.maps)) {
      const count = map.lineups.filter((row) => row.type === type).length;
      const link = links.find((item) => item.slug === slug);
      assert.equal(link?.count ?? 0, count, `${slug} ${type}`);
      if (!link) continue;
      const anchors = mapGroups(map)
        .flatMap((side) => side.groups)
        .map((group) => group.anchor);
      assert.ok(anchors.includes(link.anchor), `${slug} ${link.anchor}`);
      assert.ok(link.anchor.endsWith(`-${type}`));
    }
});

test('lineup snapshot rejects mismatched counts, unknown enums and unreviewed maps', () => {
  const wrongCount = structuredClone(lineupSource);
  wrongCount.maps.ancient.free += 1;
  assert.throws(() => parseLineupSnapshot(wrongCount, MAP_ORDER), /free count/);
  const wrongType = structuredClone(lineupSource);
  wrongType.maps.ancient.lineups[0]!.type = 'decoy';
  assert.throws(
    () => parseLineupSnapshot(wrongType, MAP_ORDER),
    /grenade type/,
  );
  assert.throws(
    () => parseLineupSnapshot(lineupSource, MAP_ORDER.slice(1)),
    /unknown map slug/,
  );
});

test('lineup media cannot switch origins or escape its reviewed directory', () => {
  assert.throws(
    () =>
      parseLineupSnapshot(
        { ...lineupSource, cdn: 'https://example.com/' },
        MAP_ORDER,
      ),
    /CDN/,
  );
  const traversal = structuredClone(lineupSource);
  traversal.maps.ancient.lineups[0]!.video = '../private.mp4';
  assert.throws(
    () => parseLineupSnapshot(traversal, MAP_ORDER),
    /MP4 filename/,
  );
  traversal.maps.ancient.lineups[0]!.video = 'https://example.com/video.mp4';
  assert.throws(
    () => parseLineupSnapshot(traversal, MAP_ORDER),
    /MP4 filename/,
  );
});

test('lineup cards group equivalent throws without dropping rows', () => {
  const rows = [
    {
      side: 'CT',
      type: 'molotov',
      from: 'A Site',
      to: 'Ramp',
      throw: 'Standing',
      tag: 'Retake',
      video: 'first.mp4',
    },
    {
      side: 'CT',
      type: 'molotov',
      from: 'A Site',
      to: 'Ramp',
      throw: 'Jump',
      tag: 'Retake',
      video: 'second.mp4',
    },
  ] as const;
  const cards = groupLineupCards(rows, lineups.cdn);
  assert.equal(cards.length, 1);
  assert.equal(cards[0]!.title, 'Ramp incendiary from A Site');
  assert.deepEqual(cards[0]!.tags, ['Retake']);
  assert.deepEqual(
    cards[0]!.throws.map((row) => row.label),
    ['Watch throw 1', 'Watch throw 2'],
  );
  assert.equal(cards[0]!.throws[1]!.url, `${lineups.cdn}second.mp4`);
  assert.equal(popularLandingSpots(lineups.maps.mirage!).length, 3);
});

test('the grenade spots table has landing spots for both sides of every map', () => {
  for (const [slug, map] of Object.entries(lineups.maps))
    for (const side of ['T', 'CT'] as const) {
      const rows = map.lineups.filter((row) => row.side === side);
      const spots = popularLandingSpots({ ...map, lineups: rows });
      assert.ok(spots.length > 0, `${slug} ${side}`);
      for (const spot of spots) assert.ok(rows.some((row) => row.to === spot));
    }
});

test('the smoke summary counts every free smoke and names spots for both sides', () => {
  let total = 0;
  for (const [slug, map] of Object.entries(lineups.maps)) {
    const summary = smokeSummary(map);
    for (const side of ['T', 'CT'] as const) {
      const rows = map.lineups.filter(
        (row) => row.type === 'smoke' && row.side === side,
      );
      assert.equal(summary[side].count, rows.length, `${slug} ${side}`);
      assert.ok(summary[side].spots.length > 0, `${slug} ${side}`);
      for (const spot of summary[side].spots)
        assert.ok(rows.some((row) => row.to === spot));
      total += summary[side].count;
    }
  }
  assert.equal(total, 137);
});

test('the updates snapshot preserves all 50 posts and unique stable anchors', () => {
  assert.equal(updates.length, 50);
  const entries = groupUpdates(updates).flatMap((month) => month.entries);
  assert.equal(entries.length, 50);
  assert.equal(new Set(entries.map((entry) => entry.id)).size, 50);
  assert.equal(entries[0]!.id, 'update-2026-11-23');
});

test('same-day updates receive deterministic suffixes', () => {
  const entries = groupUpdates([
    { ...updates[0]!, date: '2026-11-23' },
    { ...updates[1]!, date: '2026-11-23' },
  ])[0]!.entries;
  assert.deepEqual(
    entries.map((entry) => entry.id),
    ['update-2026-11-23', 'update-2026-11-23-2'],
  );
});

test('updates reject duplicate IDs, invalid dates and nonchronological snapshots', () => {
  const duplicate = structuredClone(updateSource);
  duplicate.updates[1]!.gid = duplicate.updates[0]!.gid;
  assert.throws(() => parseUpdates(duplicate), /unique Steam/);
  const invalid = structuredClone(updateSource);
  invalid.updates[0]!.date = '2026-02-29';
  assert.throws(() => parseUpdates(invalid), /calendar date/);
  const order = structuredClone(updateSource);
  order.updates[1]!.date = '2027-01-01';
  assert.throws(() => parseUpdates(order), /newest first/);
});
