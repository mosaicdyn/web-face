import { pages } from '../data/pages';
import { polishPages } from './pl/pages';
import { validatePages } from '../lib/content/validation';
import type { Locale } from './routes';
import type { ContentPage } from '../data/pages';

const catalogs: Record<Locale, ContentPage[]> = { en: pages, pl: polishPages };
for (const [locale, catalog] of Object.entries(catalogs)) {
  validatePages(catalog);
  if (catalog.length !== pages.length)
    throw new Error(`${locale}: incomplete translated page catalog`);
  for (const source of pages) {
    const target = catalog.find((page) => page.slug === source.slug);
    if (
      !target ||
      target.bodyKey !== source.bodyKey ||
      target.updated !== source.updated ||
      target.article !== source.article
    ) {
      throw new Error(`${locale}: structural page mismatch for ${source.slug}`);
    }
  }
}
export const localizedPages = (locale: Locale): ContentPage[] =>
  catalogs[locale];
