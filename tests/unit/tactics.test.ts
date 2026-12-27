import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseTacticSnapshot,
  parseTacticSummaries,
  sortByRound,
} from '../../src/lib/content/tactics';
import {
  TACTIC_MAPS,
  getTacticMap,
  tacticSummary,
} from '../../src/data/tactics';
import { locales } from '../../src/i18n/config';

const row = {
  id: 1,
  side: 'T',
  name: 'Fixture',
  rounds: ['buy', 'pistol'],
  faceit: false,
};
const snapshot = (rows: unknown[]) => ({
  source: { table: 'Tactics', version: '0', exported: '2026-01-01' },
  maps: { mirage: rows },
});

test('tactic snapshot keeps public facts only and orders round types', () => {
  const parsed = parseTacticSnapshot(snapshot([row]), ['mirage']);
  assert.deepEqual(parsed.maps.mirage![0]!.rounds, ['pistol', 'buy']);
  for (const field of ['text', 'file', 'url', 'video'])
    assert.throws(
      () =>
        parseTacticSnapshot(snapshot([{ ...row, [field]: 'x' }]), ['mirage']),
      /only public fields/,
    );
  assert.throws(
    () => parseTacticSnapshot(snapshot([row, row]), ['mirage']),
    /duplicate/,
  );
  assert.throws(
    () =>
      parseTacticSnapshot(snapshot([{ ...row, rounds: ['full'] }]), ['mirage']),
    /round types/,
  );
  assert.throws(
    () => parseTacticSnapshot(snapshot([row]), ['dust2']),
    /unknown map slug/,
  );
});

test('summaries cover exactly the listed tactics as short plain text', () => {
  assert.equal(
    parseTacticSummaries({ 1: 'Plain.' }, [1], 'x').get(1),
    'Plain.',
  );
  assert.throws(() => parseTacticSummaries({}, [1], 'x'), /exactly/);
  assert.throws(
    () => parseTacticSummaries({ 1: 'a', 2: 'b' }, [1], 'x'),
    /exactly/,
  );
  assert.throws(
    () => parseTacticSummaries({ 1: '<b>x</b>' }, [1], 'x'),
    /plain text/,
  );
  assert.throws(
    () => parseTacticSummaries({ 1: 'x'.repeat(201) }, [1], 'x'),
    /plain text/,
  );
});

test('published tactics have counts, order and a summary in every language', () => {
  const counts = {
    mirage: [24, 10, 14],
    inferno: [12, 5, 7],
    dust2: [18, 10, 8],
  };
  assert.deepEqual(
    TACTIC_MAPS.slice(0, Object.keys(counts).length),
    Object.keys(counts),
  );
  for (const [slug, expected] of Object.entries(counts)) {
    const map = getTacticMap(slug);
    assert.deepEqual([map.total, map.t, map.ct], expected, slug);
  }
  for (const slug of TACTIC_MAPS) {
    const map = getTacticMap(slug);
    assert.equal(map.total, map.t + map.ct);
    assert.ok(map.total > 0);
    // Rows the export files under the wrong map or position (see the data README).
    assert.ok(!map.rows.some((tactic) => [197, 227, 230].includes(tactic.id)));
    assert.ok(
      map.rows.every((tactic) => !/[\u0400-\u04ff]/.test(tactic.name)),
      slug,
    );
    const order = sortByRound(map.rows).map((tactic) => tactic.rounds[0]);
    assert.deepEqual(
      order,
      [...order].sort(
        (a, b) =>
          ['pistol', 'eco', 'force', 'buy'].indexOf(a!) -
          ['pistol', 'eco', 'force', 'buy'].indexOf(b!),
      ),
    );
    for (const locale of locales)
      for (const tactic of map.rows)
        assert.ok(
          tacticSummary(tactic, locale).trim(),
          `${locale} ${tactic.id}`,
        );
  }
});
