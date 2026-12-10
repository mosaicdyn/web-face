import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createPageTranslator,
  type PageCopy,
} from '../../src/i18n/content/page-copy';
import type { ContentPage } from '../../src/data/pages/types';

const source: ContentPage = {
  nav: 'About',
  slug: 'fixture/',
  bodyKey: 'about',
  title: 'Source',
  description: 'Description',
  crumb: 'Source',
  h1: 'Heading',
  lead: 'Lead',
  updated: '2026-12-10',
  crumbs: [['Parent', 'lineups/']],
  stats: [['7', 'items']],
  screens: [['screen-nades-single.webp', 'English screenshot']],
  faq: [['Question?', '<p>Answer.</p>']],
};
const copy: PageCopy = {
  title: 'Переклад',
  description: 'Опис',
  crumb: 'Сторінка',
  h1: 'Заголовок',
  lead: 'Вступ',
  crumbs: [['Гранати', 'lineups/']],
  statsLabels: ['елементів'],
  faq: [['Запитання?', '<p>Відповідь.</p>']],
};
const translate = createPageTranslator('uk', {
  screenshotAlts: { 'screen-nades-single.webp': 'Перекладений опис' },
  faqTitle: 'Запитання',
});

test('shared page translation preserves source identity and facts without mutating its input', () => {
  const before = structuredClone(source);
  const translated = translate(source, {
    ...copy,
    slug: 'different/',
  } as PageCopy);
  assert.equal(translated.slug, source.slug);
  assert.equal(translated.updated, source.updated);
  assert.equal(translated.bodyKey, source.bodyKey);
  assert.deepEqual(translated.stats, [['7', 'елементів']]);
  assert.deepEqual(translated.screens, [
    ['screen-nades-single.webp', 'Перекладений опис'],
  ]);
  assert.equal(translated.faq_title, 'Запитання');
  assert.ok(!('statsLabels' in translated));
  assert.deepEqual(source, before);
});

test('incomplete or structurally divergent page overlays fail before generation', () => {
  assert.throws(
    () =>
      translate(source, { ...copy, crumbs: [['Інша сторінка', 'tactics/']] }),
    /breadcrumb targets/,
  );
  assert.throws(
    () => translate(source, { ...copy, faq: [] }),
    /incomplete FAQ/,
  );
  assert.throws(
    () => translate(source, { ...copy, statsLabels: [] }),
    /preserve source count/,
  );
  assert.throws(
    () => translate(source, { ...copy, stats: [['8', 'елементів']] }),
    /not both/,
  );
  const missingAlt = createPageTranslator('uk', {
    screenshotAlts: {},
    faqTitle: 'Запитання',
  });
  assert.throws(() => missingAlt(source, copy), /missing screenshot alt/);
});
