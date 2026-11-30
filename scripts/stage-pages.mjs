import {
  readFile,
  writeFile,
  copyFile,
  mkdir,
  readdir,
  rm,
} from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist');
const manifestPath = path.join(root, 'docs/generated-files.json');
const check = process.argv.includes('--check');
const allowed = (name) =>
  /^assets\//.test(name) ||
  /^_astro\//.test(name) ||
  /^licenses\//.test(name) ||
  name.endsWith('.html') ||
  ['CNAME', 'app-ads.txt', 'robots.txt', 'sitemap.xml', '.nojekyll'].includes(
    name,
  );
async function files(directory, prefix = '') {
  return (
    await Promise.all(
      (await readdir(directory, { withFileTypes: true })).map((entry) =>
        entry.isDirectory()
          ? files(path.join(directory, entry.name), `${prefix}${entry.name}/`)
          : `${prefix}${entry.name}`,
      ),
    )
  ).flat();
}
const current = (await files(output)).sort();
assert.ok(
  current.includes('index.html'),
  'Build the complete site before staging',
);
assert.ok(
  current.every((name) => allowed(name) && !name.includes('..')),
  'Unexpected output write scope',
);
let previous = [];
try {
  previous = JSON.parse(await readFile(manifestPath, 'utf8'));
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
if (check) {
  assert.deepEqual(
    previous,
    current,
    'Generated file manifest is stale; run npm run build:pages',
  );
  for (const name of current)
    assert.deepEqual(
      await readFile(path.join(root, name)),
      await readFile(path.join(output, name)),
      `Stale generated artifact ${name}; run npm run build:pages`,
    );
  console.log(
    `Verified ${current.length} generated root publishing files against dist.`,
  );
} else {
  for (const name of previous.filter((name) => !current.includes(name))) {
    assert.ok(
      allowed(name) && !name.includes('..'),
      `Unsafe stale output ${name}`,
    );
    await rm(path.join(root, name), { force: true });
  }
  for (const name of current) {
    const destination = path.join(root, name);
    await mkdir(path.dirname(destination), { recursive: true });
    await copyFile(path.join(output, name), destination);
  }
  await writeFile(manifestPath, JSON.stringify(current, null, 2) + '\n');
  console.log(
    `Copied ${current.length} generated static files for root-based hosting. No Git or remote actions performed.`,
  );
}
