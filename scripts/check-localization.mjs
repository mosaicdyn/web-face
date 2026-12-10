import { readFile } from 'node:fs/promises';
import { locales, defaultLocale } from '../src/i18n/routes.ts';
import { assertReviewedSources } from '../src/i18n/review.ts';

for (const locale of locales.filter((locale) => locale !== defaultLocale)) {
  const manifest = JSON.parse(
    await readFile(
      new URL(`../src/i18n/${locale}/provenance.json`, import.meta.url),
      'utf8',
    ),
  );
  assertReviewedSources(manifest.sources);
  console.log(
    `Verified ${Object.keys(manifest.sources).length} reviewed source files for ${locale}.`,
  );
}
