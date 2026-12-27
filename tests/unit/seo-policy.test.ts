import { safeOutput } from '../../scripts/seo/output.mjs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { reviewReason } from '../../scripts/seo/policy.mjs';

const change = (path: string, before: string, after: string) => ({
  path,
  before,
  after,
});
const pages = ['', 'pl/', 'pt-br/', 'uk/'].map(
  (prefix) => prefix + 'tactics/inferno/index.html',
);
const route = (additional: string) =>
  "export const editorialRoutes = ['/tactics/mirage/'," +
  additional +
  '] as const;\n';
const entry = { id: 1, name: 'Hold B' };
const addition = [
  change(
    'src/data/editorial-routes.ts',
    route(''),
    route("'/tactics/inferno/',"),
  ),
  change(
    'src/data/tactics/tactics.json',
    JSON.stringify({ maps: { mirage: [entry] } }),
    JSON.stringify({
      maps: { mirage: [entry], inferno: [{ id: 2, name: 'A push' }] },
    }),
  ),
  ...pages.map((path) => change(path, '', '<html>generated</html>')),
];

test('an existing map template may expand only with its four published pages', () => {
  assert.equal(reviewReason(addition, pages), null);
  assert.ok(reviewReason(addition.slice(0, -1), pages));
  assert.ok(reviewReason(addition, pages.slice(1)));
  assert.ok(reviewReason(addition.slice(2), pages));
  const edited = structuredClone(addition);
  edited[1]!.after = edited[1]!.after.replace('Hold B', 'Replace');
  assert.ok(reviewReason(edited, pages));
  const registry = structuredClone(addition);
  registry[0]!.after += 'run();';
  assert.ok(reviewReason(registry, pages));
});

test('an otherwise routine PR cannot carry a dependency, protected target or a deletion', () => {
  for (const path of [
    'package.json',
    'package-lock.json',
    '.github/workflows/validate.yml',
    'scripts/seo/policy.mjs',
    'tests/unit/content.test.ts',
    'CNAME',
    'public/robots.txt',
    'src/content/legal/terms.astro',
    'src/data/site.ts',
    'src/sections/content/PageBody.astro',
    'src/lib/content/tactics.ts',
    'src/data/lineups/lineups-free.json',
    'src/layouts/Base.astro',
    'uk/download/index.html',
    'index.html',
    '404.html',
    'assets/qr.svg',
    'unknown/file',
  ])
    assert.ok(
      reviewReason(
        [...addition, change(path, '{}', '{"x":1}')],
        [...pages, path],
      ),
      path,
    );
  assert.ok(
    reviewReason(
      [...addition, change('tactics/index.html', 'html', '')],
      pages,
    ),
  );
  assert.ok(
    reviewReason(
      [...addition, change('src/data/sitemap.json', '[{"path":"/"}]', '[]')],
      pages,
    ),
  );
});

test('new setup maps can list solo metadata but cannot introduce a video', () => {
  const files = addition.map((f) =>
    change(
      f.path.replaceAll('tactics', 'setups'),
      f.before.replaceAll('tactics', 'setups'),
      f.after.replaceAll('tactics', 'setups'),
    ),
  );
  const manifest = pages.map((page) => page.replace('tactics', 'setups'));
  const snapshot = (freeDuo: unknown[]) =>
    JSON.stringify({
      maps: { mirage: [entry], inferno: { solo: [entry], freeDuo } },
    });
  files[1]!.after = snapshot([]);
  assert.equal(reviewReason(files, manifest), null);
  files[1]!.after = snapshot([{ id: 4, video: 'Duo/clip.mp4' }]);
  assert.ok(reviewReason(files, manifest));
});

test('rendered pages keep anchors and active resources even when the source looks routine', () => {
  const original = '<main id="tip"><a href="/guides/">Guide</a></main>';
  assert.ok(safeOutput(original, original.replace('Guide', 'Updated'), false));
  for (const added of [
    '<meta name="robots" content="noindex">',
    '<meta http-equiv="refresh" content="0">',
    '<script type="module" src="/app.js"></script>',
    '<a href="&#x68;ttps://example.org/">Link</a>',
    '<img src="https://example.org/image">',
    '<div onclick="run()">Click</div>',
    '<iframe srcdoc="x"></iframe>',
  ]) {
    assert.ok(!safeOutput(original, original + added, false), added);
    assert.ok(!safeOutput(original, original + added, true), added);
  }
  assert.ok(!safeOutput(original, original.replace('tip', 'removed'), false));
});
