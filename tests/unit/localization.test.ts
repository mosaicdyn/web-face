import { editorialRoutes } from '../../src/data/editorial-routes';
import { assertSourceDigest } from '../../src/i18n/build/source-review';
import test from 'node:test';
import assert from 'node:assert/strict';
import { localeFromPath, parseLocale } from '../../src/i18n/config';
import {
  englishPath,
  localizedPath,
  publishedPaths,
  translatedPath,
} from '../../src/i18n/routing';
import {
  DEFAULT_INPUT,
  estimate,
  formatNumber,
  validateInput,
} from '../../src/lib/elo';
import { throwsCount } from '../../src/i18n/vocabulary';
import { matchNoun } from '../../src/i18n/locales/pl/calculator';

test('locale routing preserves exact historical URLs and explicit counterparts', () => {
  assert.equal(localizedPath('/contact-us.html', 'pl'), '/pl/contact/');
  assert.equal(
    localizedPath('/lineups/mirage/#ct-smoke', 'pl'),
    '/pl/lineups/mirage/#ct-smoke',
  );
  assert.equal(
    localizedPath('/pl/lineups/mirage/?utm_source=test', 'en'),
    '/lineups/mirage/?utm_source=test',
  );
  assert.equal(englishPath('/pl/download/'), '/download/');
  assert.equal(localeFromPath('/pl/guides/'), 'pl');
  assert.equal(localeFromPath('/player/'), 'en');
  assert.equal(parseLocale('pl-PL'), 'pl');
  assert.equal(parseLocale('unknown'), 'en');
  const expected = 111 + 4 * editorialRoutes.length;
  assert.equal(new Set(publishedPaths).size, expected);
  assert.equal(publishedPaths.length, expected);
  assert.equal(
    localizedPath('/tactics/mirage/', 'pt-BR'),
    '/pt-br/tactics/mirage/',
  );
});

test('regional language resolution keeps Brazilian Portuguese distinct and maps equivalent paths', () => {
  for (const value of ['pt-BR', 'pt-br', 'PT_br'])
    assert.equal(parseLocale(value), 'pt-BR');
  for (const value of ['pt', 'pt-PT', 'pt-AO', 'br', 'ua', null, undefined])
    assert.equal(parseLocale(value), 'en');
  assert.equal(parseLocale('uk-UA'), 'uk');
  assert.equal(parseLocale('en-US'), 'en');
  assert.equal(localeFromPath('/pt-br/guides/'), 'pt-BR');
  assert.equal(localeFromPath('/pt-bravo/'), 'en');
  assert.equal(localeFromPath('/uk/contact/'), 'uk');
  assert.equal(
    localizedPath('/pt-br/guides/?utm_source=fixture#main', 'uk'),
    '/uk/guides/?utm_source=fixture#main',
  );
  assert.equal(localizedPath('/uk/contact/', 'pt-BR'), '/pt-br/contact/');
  assert.equal(translatedPath('/terms.html', 'uk'), undefined);
  assert.equal(translatedPath('/privacy.html', 'pt-BR'), undefined);
});

test('English-only legal documents and literal destinations are never fabricated', () => {
  assert.equal(translatedPath('/privacyas.html', 'pl'), undefined);
  assert.equal(localizedPath('/privacyas.html', 'pl'), '/privacyas.html');
  assert.equal(
    localizedPath('https://apps.apple.com/app/id6738445061', 'pl'),
    'https://apps.apple.com/app/id6738445061',
  );
  assert.equal(
    localizedPath('/assets/img/qr-download.svg', 'pl'),
    '/assets/img/qr-download.svg',
  );
  assert.equal(localizedPath('#maps', 'pl'), '#maps');
});

test('Polish calculator presentation preserves domain results and localizes real errors', () => {
  const en = estimate(DEFAULT_INPUT);
  const pl = estimate(DEFAULT_INPUT, 'pl');
  assert.deepEqual({ ...pl, note: '' }, { ...en, note: '' });
  assert.match(pl.note, /2,5 Elo/);
  assert.match(pl.note, /3 mecze dziennie/);
  assert.equal(formatNumber(2001, 'en'), '2,001');
  assert.equal(formatNumber(2001, 'pl').replace(/\s/g, ''), '2001');
  assert.match(
    validateInput({ ...DEFAULT_INPUT, elo: Number.NaN }, 'pl').elo!,
    /Uzupełnij/,
  );
  assert.match(
    estimate({ ...DEFAULT_INPUT, gain: 10, loss: 30, wr: 60 }, 'pl').note,
    /ponad 75%/,
  );
  assert.equal(
    estimate({ ...DEFAULT_INPUT, target: 1201 }, 'pl').note,
    'Cel został już osiągnięty.',
  );
  assert.deepEqual([1, 2, 5, 12, 21, 22, 25, 101, 102, 112].map(matchNoun), [
    'mecz',
    'mecze',
    'meczów',
    'meczów',
    'meczów',
    'mecze',
    'meczów',
    'meczów',
    'mecze',
    'meczów',
  ]);
});

test('Polish lineup quantities use real cardinal categories including Dust II 243', () => {
  assert.deepEqual(
    [1, 2, 5, 12, 21, 22, 25, 101, 102, 112, 243].map((count) =>
      throwsCount(count, 'pl'),
    ),
    [
      '1 rzut',
      '2 rzuty',
      '5 rzutów',
      '12 rzutów',
      '21 rzutów',
      '22 rzuty',
      '25 rzutów',
      '101 rzutów',
      '102 rzuty',
      '112 rzutów',
      '243 rzuty',
    ],
  );
});

test('a changed English article cannot silently retain a stale reviewed translation', () => {
  const sha256 =
    'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';
  assert.doesNotThrow(() =>
    assertSourceDigest('abc', sha256, 'fixture article'),
  );
  assert.throws(
    () => assertSourceDigest('abcd', sha256, 'fixture article'),
    /English source changed/,
  );
});
