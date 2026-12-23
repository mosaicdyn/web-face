import { locales } from '../i18n/config';
import { translatedPath } from '../i18n/routing';
import type { APIRoute } from 'astro';
import entries from '../data/sitemap.json';
import { site } from '../data/site';
import { legacyRoutes } from '../data/compatibility';
import { editorialRoutes } from '../data/editorial-routes';
import { assertIsoDate } from '../lib/content/validation';

export const GET: APIRoute = () => {
  const routes = new Set<string>([...legacyRoutes, ...editorialRoutes]);
  const seen = new Set<string>();
  const urls = entries.map((entry) => {
    if (
      !routes.has(entry.path) ||
      entry.path === '/404.html' ||
      seen.has(entry.path)
    )
      throw new Error(`Invalid sitemap route ${entry.path}`);
    if (entry.lastmod) assertIsoDate(entry.lastmod, `sitemap ${entry.path}`);
    seen.add(entry.path);
    return locales
      .flatMap((locale) => {
        const path = translatedPath(entry.path, locale);
        return path
          ? [
              `<url><loc>${site.url}${path}</loc>${entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : ''}</url>`,
            ]
          : [];
      })
      .join('');
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join('')}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
