import test from 'node:test';
import assert from 'node:assert/strict';
import {
  groupByPosition,
  parseSetupSnapshot,
  parseSetupSummaries,
} from '../../src/lib/content/setups';
import { SETUP_MAPS, getSetupMap, setupSummary } from '../../src/data/setups';
import { setupMapPage } from '../../src/data/pages/setup-maps';
import { locales } from '../../src/i18n/config';
import { setupCopy } from '../../src/i18n/setups';
import { translateSetupMap as pl } from '../../src/i18n/locales/pl/pages/setup-maps';
import { translateSetupMap as uk } from '../../src/i18n/locales/uk/pages/setup-maps';
import { translateSetupMap as ptBR } from '../../src/i18n/locales/pt-BR/pages/setup-maps';

const solo = {
  id: 1,
  side: 'CT',
  position: 'Mid',
  name: 'Fixture',
  player: 'Window',
};
const duo = {
  id: 1,
  side: 'T',
  position: 'A',
  name: 'Fixture',
  video: 'Duo/fixture.mp4',
};
const snapshot = (soloRows: unknown[], freeDuo: unknown[] = []) => ({
  source: { table: 'Setups', exported: '2026-01-01' },
  cdn: 'https://cdn.cssensei.com/',
  maps: { mirage: { solo: soloRows, freeDuo } },
});
const parse = (soloRows: unknown[], freeDuo?: unknown[]) =>
  parseSetupSnapshot(snapshot(soloRows, freeDuo), ['mirage']);

test('solo setups keep public facts only; free duo setups need a reviewed video path', () => {
  const parsed = parse([solo], [duo]);
  assert.equal(parsed.maps.mirage!.solo[0]!.player, 'Window');
  assert.equal(parsed.maps.mirage!.freeDuo[0]!.video, 'Duo/fixture.mp4');
  for (const field of ['text', 'file', 'url', 'video'])
    assert.throws(
      () => parse([{ ...solo, [field]: 'x' }]),
      /only public fields/,
    );
  assert.throws(() => parse([solo, solo]), /duplicate/);
  assert.throws(() => parse([{ ...solo, position: 'C' }]), /position/);
  for (const video of [
    '../private.mp4',
    'Solo/fixture.mp4',
    'https://example.com/video.mp4',
  ])
    assert.throws(() => parse([solo], [{ ...duo, video }]), /reviewed duo MP4/);
  assert.throws(
    () => parseSetupSnapshot(snapshot([solo]), ['dust2']),
    /unknown map slug/,
  );
});

test('setup summaries cover exactly the listed setups as short plain text', () => {
  assert.equal(parseSetupSummaries({ 1: 'Plain.' }, [1], 'x').get(1), 'Plain.');
  assert.throws(() => parseSetupSummaries({}, [1], 'x'), /exactly/);
  assert.throws(
    () => parseSetupSummaries({ 1: '<b>x</b>' }, [1], 'x'),
    /plain text/,
  );
  assert.throws(
    () => parseSetupSummaries({ 1: 'x'.repeat(201) }, [1], 'x'),
    /plain text/,
  );
});

test('only reviewed free duo videos are published across all maps', () => {
  const published = SETUP_MAPS.flatMap((map) =>
    getSetupMap(map).freeDuo.map(({ id, video }) => ({ map, id, video })),
  ).sort((a, b) => a.id - b.id);
  assert.deepEqual(published, [
    { map: 'mirage', id: 1, video: 'Retakes/mirage_t_flash_con_duo.mp4' },
    { map: 'mirage', id: 16, video: 'Duo/mirage_a_t_gen_pit_run_boost.mp4' },
  ]);
});

test('only maps with videos advertise duo setups in every locale', () => {
  const translate = { pl, uk, 'pt-BR': ptBR };
  const mirage = getSetupMap('mirage');
  for (const freeDuo of [[], mirage.freeDuo]) {
    const map = { ...mirage, freeDuo };
    const source = setupMapPage(map);
    const { label, total, ct, t } = map;
    for (const locale of locales) {
      const page = locale === 'en' ? source : translate[locale](source, map);
      const copy = setupCopy(locale);
      const fields = {
        description: page.description,
        lead: page.lead,
        access: page.faq![2]![1],
        intro: copy.intro(label, total, ct, t, freeDuo.length),
        hub: copy.hubCard.text(total, ct, t, freeDuo.length),
      };
      for (const [field, text] of Object.entries(fields)) {
        assert.equal(
          /duo|dupla|парн/iu.test(text),
          freeDuo.length > 0,
          `${locale} ${field}`,
        );
        assert.doesNotMatch(text, /\b0\b/);
      }
    }
  }
});

test('Mirage retains its solo setup counts and positions', () => {
  const mirage = getSetupMap('mirage');
  assert.deepEqual([mirage.total, mirage.ct, mirage.t], [21, 11, 10]);
  const sizes = (side: 'T' | 'CT') =>
    groupByPosition(mirage.solo, side).map((group) => [
      group.anchor,
      group.rows.length,
    ]);
  assert.deepEqual(sizes('CT'), [
    ['ct-a', 2],
    ['ct-mid', 7],
    ['ct-b', 2],
  ]);
  assert.deepEqual(sizes('T'), [
    ['t-a', 3],
    ['t-mid', 5],
    ['t-b', 2],
  ]);
});

test('all published setups have a summary in every language', () => {
  for (const slug of SETUP_MAPS) {
    const map = getSetupMap(slug);
    for (const locale of locales) {
      for (const row of map.solo)
        assert.ok(setupSummary('solo', row.id, locale).trim());
      for (const row of map.freeDuo)
        assert.ok(setupSummary('duo', row.id, locale).trim());
    }
  }
});
