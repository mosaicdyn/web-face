import { pages } from '../data/pages';
import { translatedPages as polishPages } from './locales/pl/pages';
import { translatedPages as ukrainianPages } from './locales/uk/pages';
import { translatedPages as brazilianPages } from './locales/pt-BR/pages';
import { validatePages } from '../lib/content/validation';
import type { Locale } from './config';
import type { ContentPage } from '../data/pages';

const catalogs: Record<Locale, ContentPage[]> = {
  en: pages,
  pl: polishPages,
  uk: ukrainianPages,
  'pt-BR': brazilianPages,
};
for (const [locale, catalog] of Object.entries(catalogs)) {
  validatePages(catalog);
  if (catalog.length !== pages.length)
    throw new Error(`${locale}: incomplete translated page catalog`);
  const targets = new Map(catalog.map((page) => [page.slug, page]));
  for (const source of pages) {
    const target = targets.get(source.slug);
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
