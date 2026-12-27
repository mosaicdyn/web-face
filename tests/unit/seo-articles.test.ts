import assert from 'node:assert/strict';
import test from 'node:test';
import { safeArticle } from '../../scripts/seo/articles.mjs';

const guide = 'src/content/guides/LevelTen.astro';
const body = `---
import Section from './Section.astro';
---
<Section><h2>Old</h2><p>Article</p><Tile items={items} /></Section>`;

test('article prose can gain headings and local links around existing components', () => {
  const edited = body.replace(
    '<h2>Old</h2>',
    '<h2 id="rounds">Rounds</h2><p>See <a href="/tactics/#maps">maps</a>.</p>',
  );
  for (const path of [guide, 'src/content/pt-BR/features/Smokes.astro'])
    assert.equal(safeArticle(path, body, edited), true);
  for (const path of [
    'src/content/guides/Calculator.astro',
    'src/content/uk/features/AiCoach.astro',
    'src/content/features/About.astro',
    'src/content/legal/privacy.astro',
    'src/pages/index.astro',
  ])
    assert.equal(safeArticle(path, body, edited), false);
  assert.equal(safeArticle(guide, '', edited), false);
});

test('new code, directives, external targets and frontmatter changes require review', () => {
  for (const replacement of [
    '{readFile()}',
    '<script>alert(1)</script>',
    '<script src="/local.js"/>',
    '<strong onclick="run()">Text</strong>',
    '<p set:html={value}></p>',
    '<a href="//outside.example">Text</a>',
    '<a href="https://outside.example">Text</a>',
    '<a href="javascript:run()">Text</a>',
    '<a href={target}>Text</a>',
    '<Unknown />',
    '</Section></>; run(); <> <Section>',
    '<p',
  ])
    assert.equal(
      safeArticle(guide, body, body.replace('Article', replacement)),
      false,
      replacement,
    );
  for (const edited of [
    body.replace('items={items}', 'items={run()}'),
    body.replace('./Section', './Different'),
  ])
    assert.equal(safeArticle(guide, body, edited), false);
});

test('catalog edits preserve executable source, slugs, protected pages and original publication dates', () => {
  const file = 'src/data/pages/guides.ts';
  const source = `export const pages = [{ slug: 'guides/elo/', title: 'Season', updated: '2026-01-01', article: true, faq: [['A', '<p>B</p>']] }];`;
  const revised = source
    .replace('Season', 'Season 10')
    .replace('updated:', "published: '2026-01-01', updated:")
    .replace("updated: '2026-01-01'", "updated: '2026-12-01'")
    .replace('<p>B</p>', '<p>New <em>details</em></p>');
  assert.equal(safeArticle(file, source, revised), true);
  for (const candidate of [
    revised.replace('guides/elo/', 'guides/new/'),
    revised.replace('2026-01-01', '2026-02-01'),
    revised.replace('true', 'false'),
    revised.replace("'Season 10'", 'run()'),
    revised.replace("'Season 10'", '`Season ${run()}`'),
    revised.replace('New', '<img onerror="run()">'),
    revised.replace('New', '\\x3cscript>run()</script>'),
    revised.replace('New', '<a href="//outside.example">Text</a>'),
    revised + 'run();',
  ])
    assert.equal(safeArticle(file, source, candidate), false, candidate);
  const local = 'src/i18n/locales/uk/pages/features.ts';
  const copies = `const copies = {'tactics/': {title: 'Title'}, 'about/': {title: 'About'}};`;
  assert.equal(
    safeArticle(local, copies, copies.replace('Title', 'Тактики')),
    true,
  );
  assert.equal(
    safeArticle(local, copies, copies.replace('About', 'Extra')),
    false,
  );
});
