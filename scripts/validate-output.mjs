import { locales, defaultLocale, localeFromPath } from '../src/i18n/config.ts';
import {
  publishedPaths,
  routeRegistry,
  englishPath,
} from '../src/i18n/routing.ts';
import { editorialRoutes } from '../src/data/editorial-routes.ts';
import { readFile, readdir, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { parse } from 'parse5';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist');
const baseline = JSON.parse(
  await readFile(
    path.join(root, 'tests/fixtures/baseline-manifest.json'),
    'utf8',
  ),
);
// Reviewed title/description/date changes to historical pages. The fixture stays
// the record of the original site; everything not listed here must still match it.
const revisions = new Map(
  JSON.parse(
    await readFile(path.join(root, 'src/data/metadata-revisions.json'), 'utf8'),
  ).map((revision) => [revision.path, revision]),
);
for (const revision of revisions.values()) {
  const page = baseline.pages.find((page) => page.path === revision.path);
  assert.ok(page, `Metadata revision for unknown route ${revision.path}`);
  assert.notEqual(page.family, 'legal', 'Legal metadata cannot be revised');
  assert.ok(revision.title.length <= 65, `Title too long ${revision.path}`);
  assert.ok(
    revision.description.length <= 160,
    `Description too long ${revision.path}`,
  );
  page.title = page.metadata['og:title'] = revision.title;
  page.metadata.description = page.metadata['og:description'] =
    revision.description;
  // The original hash covers the old title and date; checked field by field below.
  page.jsonLdSha256 = [];
}
const approvedQr = JSON.parse(
  await readFile(path.join(root, 'src/data/download-qr.json'), 'utf8'),
);
assert.equal(approvedQr.publicPath, '/assets/img/qr-download.svg');
const editorial = new Set(editorialRoutes);
const editorialSitemap = JSON.parse(
  await readFile(path.join(root, 'src/data/sitemap.json'), 'utf8'),
).filter((entry) => editorial.has(entry.path));
assert.deepEqual(
  editorialSitemap.map((entry) => entry.path).sort(),
  [...editorial].sort(),
  'Every editorial route needs exactly one dated sitemap entry',
);
for (const entry of editorialSitemap)
  assert.ok(entry.lastmod, `Missing editorial date for ${entry.path}`);
const digest = (bytes) => createHash('sha256').update(bytes).digest('hex');
const stable = (value) =>
  Array.isArray(value)
    ? value.map(stable)
    : value && typeof value === 'object'
      ? Object.fromEntries(
          Object.entries(value)
            .sort(([a], [b]) => a.localeCompare(b, 'en'))
            .map(([key, item]) => [key, stable(item)]),
        )
      : value;
const normalize = (value) => value.replace(/\s+/g, ' ').trim();
async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map((entry) =>
        entry.isDirectory()
          ? walk(path.join(directory, entry.name))
          : [path.join(directory, entry.name)],
      ),
    )
  ).flat();
}
function text(node) {
  return node.nodeName === '#text'
    ? node.value
    : (node.childNodes ?? []).map(text).join('');
}
function legalText(node) {
  return node.nodeName === '#text'
    ? node.value
    : (node.childNodes ?? []).map(legalText).join(' ');
}
function inspect(source) {
  const document = parse(source);
  const page = {
    ids: [],
    links: [],
    meta: {},
    forms: [],
    title: '',
    canonical: null,
    h1: 0,
    schemas: [],
    legal: null,
    language: null,
    commands: [],
    alternates: [],
  };
  function visit(node) {
    const attrs = Object.fromEntries(
      (node.attrs ?? []).map((a) => [a.name, a.value]),
    );
    if (attrs.id) page.ids.push(attrs.id);
    if (node.tagName === 'html') page.language = attrs.lang;
    if (node.tagName === 'link' && attrs.rel === 'alternate' && attrs.hreflang)
      page.alternates.push({ language: attrs.hreflang, href: attrs.href });
    if (node.tagName === 'h1') page.h1++;
    if (node.tagName === 'pre') page.commands.push(text(node));
    if (node.tagName === 'title') page.title = text(node);
    if (node.tagName === 'meta' && (attrs.name || attrs.property))
      page.meta[attrs.name || attrs.property] = attrs.content;
    if (node.tagName === 'link' && attrs.rel === 'canonical')
      page.canonical = attrs.href;
    if (node.tagName === 'form')
      page.forms.push({
        action: attrs.action ?? null,
        method: (attrs.method ?? 'get').toUpperCase(),
      });
    if ('data-legal-copy' in attrs) page.legal = normalize(legalText(node));
    for (const key of ['href', 'src'])
      if (attrs[key]) page.links.push(attrs[key]);
    if (node.tagName === 'script' && attrs.type === 'application/ld+json')
      page.schemas.push(JSON.parse(text(node)));
    for (const child of node.childNodes ?? []) visit(child);
  }
  visit(document);
  return page;
}
function routePath(file) {
  const relative = path.relative(output, file).split(path.sep).join('/');
  return relative === 'index.html'
    ? '/'
    : `/${relative.replace(/index\.html$/, '')}`;
}
const files = await walk(output);
const pages = new Map();
for (const file of files.filter((file) => file.endsWith('.html')))
  pages.set(routePath(file), inspect(await readFile(file, 'utf8')));
assert.deepEqual(
  [...pages.keys()].sort(),
  [...publishedPaths].sort(),
  'Unexpected or missing localized HTML paths',
);
for (const expected of baseline.pages) {
  const page = pages.get(expected.path);
  assert.ok(page, `Missing exact route ${expected.path}`);
  assert.equal(page.h1, 1, `Expected one H1 at ${expected.path}`);
  assert.equal(
    new Set(page.ids).size,
    page.ids.length,
    `Duplicate IDs at ${expected.path}`,
  );
  for (const id of expected.anchors)
    assert.ok(page.ids.includes(id), `Missing #${id} at ${expected.path}`);
  // Legacy legal titles are retained in their body. Their new document title adds
  // a consistent shell; meaningful copy is compared independently below.
  if (expected.family !== 'legal')
    assert.equal(page.title, expected.title, `Title drift ${expected.path}`);
  if (expected.canonical)
    assert.equal(
      page.canonical,
      expected.canonical,
      `Canonical drift ${expected.path}`,
    );
  if (expected.metadata.description)
    assert.equal(
      page.meta.description,
      expected.metadata.description,
      `Description drift ${expected.path}`,
    );
  for (const [key, value] of Object.entries(expected.metadata)) {
    if (key === 'viewport') continue;
    assert.equal(
      page.meta[key],
      value,
      `Metadata drift ${key} at ${expected.path}`,
    );
  }
  if (expected.path === '/404.html') assert.equal(page.meta.robots, 'noindex');
  const schemaHashes = page.schemas.map((value) =>
    digest(JSON.stringify(stable(value))),
  );
  for (const hash of expected.jsonLdSha256)
    assert.ok(
      schemaHashes.includes(hash),
      `Structured-data drift ${expected.path}`,
    );
  const revision = revisions.get(expected.path);
  if (revision) {
    const graph = page.schemas.flatMap((schema) => schema['@graph'] ?? []);
    const node = (type) => graph.find((item) => item['@type'] === type);
    assert.equal(node('WebPage')?.name, revision.title);
    assert.equal(node('WebPage')?.description, revision.description);
    assert.ok(node('BreadcrumbList'), `Missing breadcrumbs ${expected.path}`);
    if (expected.family === 'article')
      assert.equal(node('Article')?.dateModified, revision.lastmod);
  }
  for (const form of expected.forms)
    assert.ok(
      page.forms.some(
        (candidate) =>
          candidate.action === form.action && candidate.method === form.method,
      ),
      `Form contract drift ${expected.path}`,
    );
  if (expected.approvedCopyBaseline)
    assert.equal(
      digest(page.legal ?? ''),
      expected.approvedCopyBaseline.normalizedBodyTextSha256,
      `Legal copy drift ${expected.path}`,
    );
}
for (const [pagePath, page] of pages) {
  assert.equal(page.h1, 1, `Expected one H1 at ${pagePath}`);
  assert.equal(
    new Set(page.ids).size,
    page.ids.length,
    `Duplicate IDs at ${pagePath}`,
  );
  assert.equal(
    page.language,
    localeFromPath(pagePath),
    `Wrong document language ${pagePath}`,
  );
  for (const raw of page.links) {
    const url = new URL(raw, `https://therushb.com${pagePath}`);
    if (url.origin !== 'https://therushb.com') continue;
    if (
      localeFromPath(pagePath) !== defaultLocale &&
      !raw.startsWith('#') &&
      !raw.startsWith('/_astro/') &&
      !raw.startsWith('/assets/') &&
      !raw.startsWith('/licenses/')
    ) {
      const route = routeRegistry.find((entry) => entry.id === url.pathname);
      assert.ok(
        !route?.paths[localeFromPath(pagePath)] ||
          route.id === englishPath(pagePath),
        `Localized page links to English counterpart: ${raw} at ${pagePath}`,
      );
    }
    let local = path.join(output, decodeURIComponent(url.pathname));
    let info;
    try {
      info = await stat(local);
    } catch {
      throw new Error(`Missing local reference ${raw} at ${pagePath}`);
    }
    if (info.isDirectory()) local = path.join(local, 'index.html');
    if (url.hash) {
      const targetRoute = routePath(local);
      const target = pages.get(targetRoute);
      if (target)
        assert.ok(
          target.ids.includes(decodeURIComponent(url.hash.slice(1))),
          `Missing fragment ${raw} at ${pagePath}`,
        );
    }
  }
}
for (const route of routeRegistry.filter(
  (route) => Object.values(route.paths).filter(Boolean).length > 1,
)) {
  const available = locales.filter((locale) => route.paths[locale]);
  const expectedAlternates = [
    ...available.map((language) => ({
      language,
      href: `https://therushb.com${route.paths[language]}`,
    })),
    {
      language: 'x-default',
      href: `https://therushb.com${route.paths[defaultLocale]}`,
    },
  ];
  for (const locale of available) {
    const targetPath = route.paths[locale];
    const page = pages.get(targetPath);
    assert.ok(page, `Missing localized page ${targetPath}`);
    assert.equal(page.canonical, `https://therushb.com${targetPath}`);
    assert.deepEqual(
      page.alternates,
      expectedAlternates,
      `Broken alternates ${targetPath}`,
    );
    if (editorial.has(route.id)) {
      assert.ok(page.meta.description, `Missing description ${targetPath}`);
      assert.ok(page.title.length <= 65, `Title too long ${targetPath}`);
      assert.ok(
        page.meta.description.length <= 160,
        `Description too long ${targetPath}`,
      );
    }
    if (locale === defaultLocale) continue;
    // Editorial routes have no historical baseline; their English page is the source.
    const source = baseline.pages.find((page) => page.path === route.id) ?? {
      anchors: [],
      title: pages.get(route.id).title,
    };
    for (const id of source.anchors)
      assert.ok(page.ids.includes(id), `Missing #${id} at ${targetPath}`);
    assert.deepEqual(
      page.commands,
      pages.get(route.id).commands,
      `Command literals changed ${targetPath}`,
    );
    assert.notEqual(
      page.title,
      source.title,
      `Untranslated title ${targetPath}`,
    );
    assert.ok(page.meta.description, `Missing description ${targetPath}`);
  }
}
for (const file of baseline.protectedFiles) {
  const isApprovedQr = file.path === approvedQr.publicPath;
  if (isApprovedQr)
    assert.equal(
      file.sha256,
      approvedQr.baselineAssetSha256,
      'Unexpected QR baseline',
    );
  assert.equal(
    digest(await readFile(path.join(output, file.path))),
    isApprovedQr ? approvedQr.assetSha256 : file.sha256,
    `Protected file drift ${file.path}`,
  );
}
for (const snapshot of baseline.contentSnapshots) {
  const name = path.basename(snapshot.path);
  const family = name === 'lineups_free.json' ? 'lineups' : 'updates';
  const currentName = name === 'lineups_free.json' ? 'lineups-free.json' : name;
  assert.equal(
    digest(await readFile(path.join(root, 'src/data', family, currentName))),
    snapshot.sha256,
    `Snapshot drift ${name}`,
  );
}
const externalTargets = new Set(
  [...pages.values()]
    .flatMap((page) => page.links)
    .filter((raw) => /^(?:https?:|mailto:)/.test(raw)),
);
for (const url of baseline.nonVideoExternalTargets) {
  if (
    url.startsWith('https://fonts.googleapis.com') ||
    url.startsWith('https://fonts.gstatic.com')
  )
    continue;
  assert.ok(externalTargets.has(url), `External destination removed ${url}`);
}
assert.ok(
  files.some((file) => file.endsWith(`${path.sep}.nojekyll`)),
  'Missing .nojekyll',
);
const sitemap = await readFile(path.join(output, 'sitemap.xml'), 'utf8');
const originalSitemap = await readFile(
  path.join(root, 'tests/fixtures/sitemap.xml'),
  'utf8',
);
const sitemapEntries = (source) =>
  [...source.matchAll(/<url>([\s\S]*?)<\/url>/g)]
    .map(([, entry]) => ({
      loc: entry.match(/<loc>([^<]+)<\/loc>/)?.[1],
      lastmod: entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1] ?? null,
    }))
    .sort((a, b) => (a.loc ?? '').localeCompare(b.loc ?? '', 'en'));
const expectedSitemap = [
  ...sitemapEntries(originalSitemap),
  ...editorialSitemap.map((entry) => ({
    loc: `https://therushb.com${entry.path}`,
    lastmod: entry.lastmod,
  })),
]
  .flatMap((entry) => {
    const route = routeRegistry.find(
      (route) => `https://therushb.com${route.id}` === entry.loc,
    );
    return locales.flatMap((locale) =>
      route?.paths[locale]
        ? [
            {
              loc: `https://therushb.com${route.paths[locale]}`,
              lastmod: revisions.get(route.id)?.lastmod ?? entry.lastmod,
            },
          ]
        : [],
    );
  })
  .sort((a, b) => a.loc.localeCompare(b.loc, 'en'));
assert.deepEqual(
  sitemapEntries(sitemap),
  expectedSitemap,
  'Sitemap availability/date drift from source and locale registry',
);
assert.ok(!sitemap.includes('/404.html'), '404 must not be indexed in sitemap');
for (const match of sitemap.matchAll(
  /<loc>https:\/\/therushb\.com([^<]+)<\/loc>/g,
))
  assert.ok(pages.has(match[1]), `Unknown sitemap path ${match[1]}`);
console.log(
  `Validated ${pages.size} routes, anchors, local references, legal copy, metadata, protected files and data snapshots.`,
);
