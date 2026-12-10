import test from 'node:test';
import assert from 'node:assert/strict';
import { languageLinkHref } from '../../src/i18n/url-context';

function context(value: string, ids: string[] = []) {
  return {
    currentUrl: new URL(value),
    baseUrl: 'https://therushb.com/pl/lineups/mirage/',
    hasFragment: (id: string) => ids.includes(id),
  };
}

test('language links preserve native paths and only safe campaign/current-section context', () => {
  const source = context(
    'https://therushb.com/pl/lineups/mirage/?utm_source=fixture&utm_campaign=launch&redirect=https://example.test&token=private#ct-smoke',
    ['ct-smoke'],
  );
  const before = source.currentUrl.href;
  assert.equal(
    languageLinkHref('/uk/lineups/mirage/', source),
    'https://therushb.com/uk/lineups/mirage/?utm_source=fixture&utm_campaign=launch#ct-smoke',
  );
  assert.equal(source.currentUrl.href, before);
  assert.equal(
    languageLinkHref(
      '/pt-br/download/?stay=1',
      context('https://therushb.com/download/?stay=0'),
    ),
    'https://therushb.com/pt-br/download/?stay=1',
  );
});

test('invalid fragments, controls and oversized queries cannot leak into language URLs', () => {
  assert.equal(
    languageLinkHref('/uk/', context('https://therushb.com/#%zz')),
    'https://therushb.com/uk/',
  );
  assert.equal(
    languageLinkHref('/uk/', context('https://therushb.com/#missing')),
    'https://therushb.com/uk/',
  );
  assert.equal(
    languageLinkHref(
      '/uk/',
      context(
        `https://therushb.com/?utm_source=${'x'.repeat(201)}&utm_medium=%0a&stay=false`,
      ),
    ),
    'https://therushb.com/uk/',
  );
  const allowed = 'x'.repeat(200);
  assert.equal(
    new URL(
      languageLinkHref(
        '/uk/',
        context(`https://therushb.com/?utm_source=${allowed}&stay=1`),
      ),
    ).searchParams.get('utm_source'),
    allowed,
  );
  const unicode = context(
    'https://therushb.com/#%D0%BA%D0%B8%D0%B4%D0%BA%D0%B8',
    ['кидки'],
  );
  assert.equal(
    new URL(languageLinkHref('/uk/', unicode)).hash,
    '#%D0%BA%D0%B8%D0%B4%D0%BA%D0%B8',
  );
});

test('recomposition from the native href removes a stale section or query after navigation', () => {
  const href = '/lineups/mirage/';
  assert.match(
    languageLinkHref(
      href,
      context('https://therushb.com/pl/?utm_source=first#main', ['main']),
    ),
    /utm_source=first#main$/,
  );
  assert.equal(
    languageLinkHref(href, context('https://therushb.com/pl/')),
    'https://therushb.com/lineups/mirage/',
  );
});
