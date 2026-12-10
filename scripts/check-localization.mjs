import { readFile, readdir } from 'node:fs/promises';
import { locales, defaultLocale } from '../src/i18n/config.ts';
import { assertReviewedSources } from '../src/i18n/build/source-review.ts';

const sourceGroups = [
  'src/content/features',
  'src/content/guides',
  'src/data/pages',
  'src/i18n/locales/en',
];
const expectedSources = (
  await Promise.all(
    sourceGroups.map(async (directory) =>
      (await readdir(new URL(`../${directory}/`, import.meta.url)))
        .filter(
          (file) =>
            /\.(astro|ts)$/.test(file) &&
            !['index.ts', 'types.ts'].includes(file),
        )
        .map((file) => `${directory}/${file}`),
    ),
  )
)
  .flat()
  .sort();

for (const locale of locales.filter((locale) => locale !== defaultLocale)) {
  const manifest = JSON.parse(
    await readFile(
      new URL(`../src/i18n/locales/${locale}/provenance.json`, import.meta.url),
      'utf8',
    ),
  );
  if (
    !manifest.sources ||
    JSON.stringify(Object.keys(manifest.sources).sort()) !==
      JSON.stringify(expectedSources)
  )
    throw new Error(
      `${locale}: source review manifest must cover every canonical article and metadata module`,
    );
  assertReviewedSources(manifest.sources, new URL('../', import.meta.url));
  console.log(
    `Verified ${Object.keys(manifest.sources).length} reviewed source files for ${locale}.`,
  );
}
