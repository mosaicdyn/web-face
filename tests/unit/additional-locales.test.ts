import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import source from '../../src/data/updates/updates.json';
import ukOverlay from '../../src/data/updates/updates.uk.json';
import ptBROverlay from '../../src/data/updates/updates.pt-BR.json';
import { getUpdates, updates } from '../../src/data/updates';
import { lineups } from '../../src/data/lineups';
import { groupLineupCards, mapGroups } from '../../src/lib/content/lineups';
import {
  applyUpdateTranslations,
  groupUpdates,
  niceDate,
} from '../../src/lib/content/updates';
import {
  throwsCount,
  throwTechnique,
  lineupTag,
} from '../../src/i18n/vocabulary';
import {
  DEFAULT_INPUT,
  estimate,
  formatNumber,
  validateInput,
} from '../../src/lib/elo';

test('Ukrainian and Brazilian quantities preserve natural cardinal agreement', () => {
  assert.deepEqual(
    [0, 1, 2, 5, 11, 21, 22, 101, 112, 1.5].map((count) =>
      throwsCount(count, 'uk'),
    ),
    [
      '0 кидків',
      '1 кидок',
      '2 кидки',
      '5 кидків',
      '11 кидків',
      '21 кидок',
      '22 кидки',
      '101 кидок',
      '112 кидків',
      '1,5 кидка',
    ],
  );
  assert.deepEqual(
    [0, 1, 2, 21].map((count) => throwsCount(count, 'pt-BR')),
    ['0 lançamentos', '1 lançamento', '2 lançamentos', '21 lançamentos'],
  );
});

for (const locale of ['uk', 'pt-BR'] as const) {
  test(`${locale}: translated calculator keeps arithmetic and regional decimal formatting`, () => {
    const result = estimate(DEFAULT_INPUT, locale);
    assert.deepEqual(
      { ...result, note: '' },
      { ...estimate(DEFAULT_INPUT), note: '' },
    );
    assert.match(result.note, /2,5/);
    assert.notEqual(
      validateInput({ ...DEFAULT_INPUT, elo: NaN }, locale).elo,
      validateInput({ ...DEFAULT_INPUT, elo: NaN }).elo,
    );
    assert.notEqual(
      estimate({ ...DEFAULT_INPUT, gain: 10, loss: 30, wr: 60 }, locale).note,
      estimate({ ...DEFAULT_INPUT, gain: 10, loss: 30, wr: 60 }).note,
    );
    assert.notEqual(
      estimate({ ...DEFAULT_INPUT, target: 1201 }, locale).note,
      estimate({ ...DEFAULT_INPUT, target: 1201 }).note,
    );
    assert.equal(
      formatNumber(2001, locale).replace(/\s/g, ''),
      locale === 'pt-BR' ? '2.001' : '2001',
    );
  });

  test(`${locale}: every update retains immutable identity, history, anchor and source explanation`, () => {
    const translated = getUpdates(locale);
    assert.equal(translated.length, 50);
    assert.deepEqual(
      translated.map(({ gid, date }) => ({ gid, date })),
      updates.map(({ gid, date }) => ({ gid, date })),
    );
    assert.deepEqual(
      groupUpdates(translated, locale).flatMap(({ entries }) =>
        entries.map(({ id }) => id),
      ),
      groupUpdates(updates).flatMap(({ entries }) =>
        entries.map(({ id }) => id),
      ),
    );
    for (const [index, item] of translated.entries()) {
      assert.notEqual(item.title, updates[index]!.title);
      assert.equal(Boolean(item.matters), Boolean(updates[index]!.matters));
    }
    assert.match(
      niceDate('2026-11-23', locale),
      locale === 'uk' ? /листопада/ : /novembro/,
    );
  });

  test(`${locale}: all exported throw techniques and tags are translated without changing grouping or media`, () => {
    for (const map of Object.values(lineups.maps)) {
      assert.deepEqual(
        mapGroups(map, locale).map(({ groups }) =>
          groups.map(({ anchor }) => anchor),
        ),
        mapGroups(map).map(({ groups }) => groups.map(({ anchor }) => anchor)),
      );
      const cards = groupLineupCards(map.lineups, lineups.cdn, locale);
      const english = groupLineupCards(map.lineups, lineups.cdn);
      assert.deepEqual(
        cards.flatMap(({ throws }) => throws.map(({ url }) => url)),
        english.flatMap(({ throws }) => throws.map(({ url }) => url)),
      );
      for (const row of map.lineups) {
        assert.doesNotThrow(() => throwTechnique(row.throw, locale));
        if (row.tag) assert.doesNotThrow(() => lineupTag(row.tag!, locale));
      }
    }
    assert.throws(() => throwTechnique('Unknown throw', locale), /Unreviewed/);
  });
}

test('translation loading cannot substitute one Portuguese/Ukrainian overlay for another locale', () => {
  const hash = createHash('sha256')
    .update(JSON.stringify(source))
    .digest('hex');
  assert.throws(
    () => applyUpdateTranslations(updates, ptBROverlay, hash, 'uk'),
    /incorrect locale/,
  );
  assert.throws(
    () => applyUpdateTranslations(updates, ukOverlay, hash, 'pt-BR'),
    /incorrect locale/,
  );
  assert.throws(
    () => applyUpdateTranslations(updates, ukOverlay, 'stale', 'uk'),
    /stale source/,
  );
});
