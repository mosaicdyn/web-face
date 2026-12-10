import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import source from '../../src/data/updates/updates.json';
import overlay from '../../src/data/updates/updates.pl.json';
import { getUpdates, updates } from '../../src/data/updates';
import { lineups } from '../../src/data/lineups';
import {
  applyUpdateTranslations,
  groupUpdates,
  niceDate,
} from '../../src/lib/content/updates';
import { groupLineupCards, mapGroups } from '../../src/lib/content/lineups';
import { throwTechnique, lineupTag } from '../../src/i18n/vocabulary';

const sourceHash = createHash('sha256')
  .update(JSON.stringify(source))
  .digest('hex');

test('all Polish update summaries preserve immutable identities, dates and anchors', () => {
  const original = JSON.stringify(updates);
  const polish = getUpdates('pl');
  assert.equal(polish.length, 50);
  assert.equal(getUpdates(), updates);
  assert.deepEqual(
    polish.map(({ gid, date }) => ({ gid, date })),
    updates.map(({ gid, date }) => ({ gid, date })),
  );
  assert.deepEqual(
    groupUpdates(polish, 'pl').flatMap(({ entries }) =>
      entries.map(({ id }) => id),
    ),
    groupUpdates(updates).flatMap(({ entries }) => entries.map(({ id }) => id)),
  );
  assert.equal(polish[0]!.title, 'Poprawki Cobblestone po powrocie mapy');
  assert.equal(niceDate('2026-11-23', 'pl'), '23 listopada 2026');
  assert.equal(groupUpdates(polish, 'pl')[0]!.label, 'listopad 2026');
  assert.equal(JSON.stringify(updates), original);
});

test('stale, incomplete or structurally incorrect translation overlays stop the build', () => {
  assert.throws(
    () => applyUpdateTranslations(updates, overlay, 'changed-source', 'pl'),
    /stale source/,
  );
  const missing = structuredClone(overlay) as {
    sourceSha256: string;
    locale: string;
    entries: Record<string, unknown>;
  };
  delete missing.entries[updates[0]!.gid];
  assert.throws(
    () => applyUpdateTranslations(updates, missing, sourceHash, 'pl'),
    /missing or extra/,
  );
  const extra = structuredClone(overlay) as typeof missing;
  extra.entries['unreviewed'] = extra.entries[updates[0]!.gid];
  assert.throws(
    () => applyUpdateTranslations(updates, extra, sourceHash, 'pl'),
    /missing or extra/,
  );
  const malformed = structuredClone(overlay);
  malformed.entries['1849827110444052'].points.pop();
  assert.throws(
    () => applyUpdateTranslations(updates, malformed, sourceHash, 'pl'),
    /preserve source item count/,
  );
  const blank = structuredClone(overlay);
  blank.entries['1849827110444052'].title = ' ';
  assert.throws(
    () => applyUpdateTranslations(updates, blank, sourceHash, 'pl'),
    /non-empty text/,
  );
});

test('Polish lineup presentation preserves callouts, links, technique keys and grouping', () => {
  const rows = [
    {
      side: 'CT',
      type: 'molotov',
      from: 'A Site',
      to: 'Ramp',
      throw: 'Standing · jump + W + left click',
      tag: 'Retake',
      video: 'first.mp4',
    },
    {
      side: 'CT',
      type: 'molotov',
      from: 'A Site',
      to: 'Ramp',
      throw: 'Crouching · both buttons',
      tag: 'Retake',
      video: 'second.mp4',
    },
  ] as const;
  const original = JSON.stringify(rows);
  const english = groupLineupCards(rows, lineups.cdn);
  const polish = groupLineupCards(rows, lineups.cdn, 'pl');
  assert.equal(polish[0]!.title, 'Ramp — granat zapalający z pozycji A Site');
  assert.equal(
    polish[0]!.throws[0]!.technique,
    'Stojąc · skok + W + lewy przycisk myszy',
  );
  assert.equal(polish[0]!.throws[1]!.label, 'Obejrzyj rzut 2');
  assert.deepEqual(
    polish[0]!.throws.map(({ url }) => url),
    english[0]!.throws.map(({ url }) => url),
  );
  assert.equal(JSON.stringify(rows), original);
  for (const map of Object.values(lineups.maps)) {
    const plGroups = mapGroups(map, 'pl');
    assert.deepEqual(
      plGroups.map(({ groups }) => groups.map(({ anchor }) => anchor)),
      mapGroups(map).map(({ groups }) => groups.map(({ anchor }) => anchor)),
    );
    assert.equal(
      plGroups.reduce((sum, { count }) => sum + count, 0),
      map.free,
    );
    for (const row of map.lineups) {
      assert.doesNotThrow(() => throwTechnique(row.throw, 'pl'));
      if (row.tag) assert.doesNotThrow(() => lineupTag(row.tag!, 'pl'));
    }
  }
  assert.throws(
    () => throwTechnique('New unreviewed technique', 'pl'),
    /Unreviewed Polish/,
  );
  assert.throws(() => lineupTag('New tag', 'pl'), /Unreviewed Polish/);
});
