import type { ContentPage } from '../../data/pages/types';
import type { TranslatedLocale } from '../config';

/** Translations can replace presentation, never the source page's identity or facts. */
export type PageCopy = Pick<
  ContentPage,
  'title' | 'description' | 'crumb' | 'h1' | 'lead'
> &
  Pick<Partial<ContentPage>, 'crumbs' | 'stats' | 'faq' | 'faq_title'> & {
    statsLabels?: string[];
  };

export interface PagePresentation {
  screenshotAlts: Readonly<Record<string, string>>;
  faqTitle: string;
}

/** Bind a locale's reviewed labels to the shared page-structure contract. */
export function createPageTranslator(
  locale: TranslatedLocale,
  presentation: PagePresentation,
): (page: ContentPage, copy: PageCopy) => ContentPage {
  return (page, copy) => {
    const at = `${locale} page ${page.slug}`;
    if (page.crumbs?.length !== copy.crumbs?.length)
      throw new Error(`${at}: breadcrumb identity mismatch`);
    if (
      page.crumbs?.some(([, href], index) => copy.crumbs![index]![1] !== href)
    )
      throw new Error(`${at}: translation cannot change breadcrumb targets`);
    if ((page.faq?.length ?? 0) !== (copy.faq?.length ?? 0))
      throw new Error(`${at}: incomplete FAQ translation`);
    if (copy.stats && copy.statsLabels)
      throw new Error(`${at}: provide statistic values or labels, not both`);
    if (
      (copy.stats && copy.stats.length !== page.stats?.length) ||
      (!copy.stats &&
        page.stats &&
        copy.statsLabels?.length !== page.stats.length) ||
      (!page.stats && copy.statsLabels)
    )
      throw new Error(
        `${at}: translated statistics must preserve source count`,
      );

    return {
      ...page,
      title: copy.title,
      description: copy.description,
      crumb: copy.crumb,
      h1: copy.h1,
      lead: copy.lead,
      crumbs: copy.crumbs,
      stats:
        copy.stats ??
        page.stats?.map(([value], index) => [value, copy.statsLabels![index]!]),
      screens: page.screens?.map(([file]) => {
        const alt = presentation.screenshotAlts[file];
        if (!alt?.trim())
          throw new Error(`${at}: missing screenshot alt for ${file}`);
        return [file, alt];
      }),
      faq: copy.faq,
      faq_title: copy.faq_title ?? presentation.faqTitle,
    };
  };
}
