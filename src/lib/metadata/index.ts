import { site } from '../../data/site';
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

export function pageSchema(page: ContentPage) {
  const url = `${site.url}/${page.slug}`;
  const crumbs = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
    ...(page.crumbs ?? []).map(([name, href], index) => ({
      '@type': 'ListItem',
      position: index + 2,
      name,
      item: `${site.url}/${href.replace(/^\//, '')}`,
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
      description: page.description,
      isPartOf: { '@id': `${site.url}/#website` },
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
      datePublished: page.updated,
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
