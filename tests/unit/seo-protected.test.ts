import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import assert from 'node:assert/strict';
import { isProtected } from '../../scripts/seo/protected.mjs';

test('the release guard, packages, domain and legal sources wait for a person', () => {
  for (const path of [
    '.github/workflows/seo.yml',
    'scripts/seo/check.mjs',
    'tests/unit/seo-policy.test.ts',
    'package.json',
    'package-lock.json',
    'AGENTS.md',
    'docs/seo-publication.md',
    '.gitattributes',
    'CNAME',
    'public/CNAME',
    'public/app-ads.txt',
    'robots.txt',
    'src/content/legal/terms.astro',
    'src/pages/privacygp.html.astro',
  ])
    assert.ok(isProtected(path), path);
});

test('site content, sections and generated pages do not', () => {
  for (const path of [
    'src/content/guides/Binds.astro',
    'src/sections/lineups/MapLineups.astro',
    'src/data/pages/guides.ts',
    'tests/e2e/interactions.spec.ts',
    'tests/unit/content.test.ts',
    'pl/tactics/mirage/index.html',
    // Generated from src/content/legal; check:pages proves they match.
    'privacy.html',
  ])
    assert.ok(!isProtected(path), path);
});

const script = fileURLToPath(
  new URL('../../scripts/seo/check.mjs', import.meta.url),
);

/** Runs the real check on a small repository with one commit on top of main. */
function decision(files: Record<string, string>, message = 'seo: edit') {
  const cwd = mkdtempSync(join(tmpdir(), 'seo-check-'));
  const git = (...args: string[]) =>
    execFileSync(
      'git',
      ['-c', 'user.name=t', '-c', 'user.email=t@example.test', ...args],
      { cwd, encoding: 'utf8' },
    ).trim();
  const write = (path: string, text: string) => {
    mkdirSync(dirname(join(cwd, path)), { recursive: true });
    writeFileSync(join(cwd, path), text);
  };
  try {
    git('init', '-q');
    write('docs/generated-files.json', '[]');
    write('src/sections/Hero.astro', 'old');
    git('add', '.');
    git('commit', '-qm', 'main');
    const base = git('rev-parse', 'HEAD');
    for (const [path, text] of Object.entries(files)) write(path, text);
    git('add', '.');
    git('commit', '-qm', message);
    return execFileSync(process.execPath, [script, base, 'HEAD'], {
      cwd,
      encoding: 'utf8',
      env: { PATH: process.env.PATH },
    }).trim();
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

test('an unusual edit is published, a protected file is not', () => {
  assert.match(decision({ 'src/sections/Hero.astro': 'new' }), /^eligible/);
  assert.match(
    decision({ 'src/sections/Hero.astro': 'new', 'package.json': '{}' }),
    /^review — Protected file/,
  );
});

test('a new page is published only with the owner’s yes in a commit', () => {
  const page = { 'tactics/nuke/index.html': '<p>new</p>' };
  assert.match(decision(page), /^review — New page waits/);
  assert.match(
    decision(page, 'seo: nuke\n\nPage-approved: owner'),
    /^eligible/,
  );
});
