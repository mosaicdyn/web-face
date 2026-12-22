import { type Locale } from '../../i18n/config';
import { localizedPath } from '../../i18n/routing';
import { site } from '../../data/site';
import { messages } from '../../i18n/messages';
import type { ContentPage } from '../../data/pages';

export function stripTags(value: string): string {
  return value.replace(/<[^>]+>/g, '');
}

/** Escape script delimiters even when future authored content contains HTML. */
export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value)
    .replaceAll('<', '\\u003c')
    .replaceAll('>', '\\u003e')
    .replaceAll('&', '\\u0026');
}

export function pageSchema(page: ContentPage, locale: Locale = 'en') {
  const home = `${site.url}${localizedPath('/', locale)}`;
  const url = `${site.url}${localizedPath(`/${page.slug}`, locale)}`;
  const crumbs = [
    {
      '@type': 'ListItem',
      position: 1,
      name: messages(locale).home,
      item: home,
    },
    ...(page.crumbs ?? []).map(([name, href], index) => ({
      '@type': 'ListItem',
      position: index + 2,
      name,
      item: `${site.url}${localizedPath(`/${href.replace(/^\//, '')}`, locale)}`,
    })),
  ];
  crumbs.push({
    '@type': 'ListItem',
    position: crumbs.length + 1,
    name: page.crumb,
    item: url,
  });
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': url,
      url,
      name: page.title,
      ...(locale !== 'en' ? { inLanguage: locale } : {}),
      description: page.description,
      isPartOf: { '@id': `${home}#website` },
    },
    { '@type': 'BreadcrumbList', itemListElement: crumbs },
  ];
  if (page.article) {
    const organization = {
      '@type': 'Organization',
      name: site.name,
      url: `${site.url}/`,
    };
    graph.push({
      '@type': 'Article',
      headline: stripTags(page.h1),
      description: page.description,
      mainEntityOfPage: { '@id': url },
      datePublished: page.published ?? page.updated,
      dateModified: page.updated,
      author: organization,
      publisher: organization,
      image: `${site.url}/assets/img/og-image.jpg`,
    });
  }
  if (page.faq?.length)
    graph.push({
      '@type': 'FAQPage',
      mainEntity: page.faq.map(([name, answer]) => ({
        '@type': 'Question',
        name,
        acceptedAnswer: { '@type': 'Answer', text: stripTags(answer) },
      })),
    });
  return { '@context': 'https://schema.org', '@graph': graph };
}
