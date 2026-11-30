import { readFile, mkdir, writeFile, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const manifest = JSON.parse(
  await readFile(path.join(root, 'src/data/assets.json'), 'utf8'),
);
const seen = new Set();
const copies = [];
for (const entry of manifest) {
  for (const value of [entry.source, entry.public]) {
    if (
      typeof value !== 'string' ||
      !value ||
      value.includes('..') ||
      path.isAbsolute(value)
    )
      throw new Error(`Unsafe asset path ${value}`);
  }
  if (seen.has(entry.public))
    throw new Error(`Duplicate public asset ${entry.public}`);
  seen.add(entry.public);
  const target = path.join(root, 'public/assets', entry.public);
  copies.push({ source: path.join(root, 'src/assets', entry.source), target });
}
const sourceFiles = await readdir(path.join(root, 'src/assets'), {
  recursive: true,
  withFileTypes: true,
});
for (const file of sourceFiles) {
  if (!file.isFile()) continue;
  const relative = path
    .relative(
      path.join(root, 'src/assets'),
      path.join(file.parentPath, file.name),
    )
    .split(path.sep)
    .join('/');
  if (relative.startsWith('fonts/')) {
    if (relative.endsWith('/OFL.txt')) {
      const target = path.join(root, 'public/licenses', relative);
      copies.push({ source: path.join(root, 'src/assets', relative), target });
    }
    continue; // Font CSS/WOFF2 are hashed by Vite.
  }
  if (!manifest.some((entry) => entry.source === relative))
    throw new Error(`Unregistered asset ${relative}`);
}
// Validate and read every input before replacing these exclusively generated trees.
const ready = await Promise.all(
  copies.map(async ({ source, target }) => ({
    target,
    bytes: await readFile(source),
  })),
);
await rm(path.join(root, 'public/assets'), { recursive: true, force: true });
await rm(path.join(root, 'public/licenses/fonts'), {
  recursive: true,
  force: true,
});
for (const { target, bytes } of ready) {
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, bytes);
}
console.log(`Prepared ${seen.size} assets from grouped sources.`);
