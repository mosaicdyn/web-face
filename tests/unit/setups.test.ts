import test from 'node:test';
import assert from 'node:assert/strict';
import {
  groupByPosition,
  parseSetupSnapshot,
  parseSetupSummaries,
} from '../../src/lib/content/setups';
import { SETUP_MAPS, getSetupMap, setupSummary } from '../../src/data/setups';
import { locales } from '../../src/i18n/config';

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

test('published setups have counts, positions and a summary in every language', () => {
  assert.deepEqual(SETUP_MAPS, ['mirage']);
  const mirage = getSetupMap('mirage');
  assert.deepEqual([mirage.total, mirage.ct, mirage.t], [21, 11, 10]);
  assert.equal(mirage.freeDuo.length, 2);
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
  for (const locale of locales) {
    for (const row of mirage.solo)
      assert.ok(setupSummary('solo', row.id, locale).trim());
    for (const row of mirage.freeDuo)
      assert.ok(setupSummary('duo', row.id, locale).trim());
  }
});
