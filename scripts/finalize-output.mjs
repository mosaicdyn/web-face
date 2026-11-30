import { readFile, rm, writeFile } from 'node:fs/promises';

// Astro directory-format pages intentionally retain /feature/index.html. The
// store/legal compatibility routes must instead remain literal *.html files.
for (const name of [
  'contact-us',
  'privacy',
  'privacyas',
  'privacygp',
  'terms',
  'termsas',
  'termsgp',
]) {
  const directory = new URL(`../dist/${name}.html/`, import.meta.url);
  const html = await readFile(new URL('index.html', directory));
  await rm(directory, { recursive: true });
  await writeFile(new URL(`../dist/${name}.html`, import.meta.url), html);
}
