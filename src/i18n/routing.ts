import { legacyRoutes } from '../data/compatibility';
import { editorialRoutes } from '../data/editorial-routes';
import {
  type Locale,
  localeConfig,
  locales,
  translatedLocales,
  defaultLocale,
} from './config';

const englishOnly = new Set([
  '/404.html',
  '/privacy.html',
  '/privacyas.html',
  '/privacygp.html',
  '/terms.html',
  '/termsas.html',
  '/termsgp.html',
]);
export const routeRegistry = [...legacyRoutes, ...editorialRoutes].map(
  (id) => ({
    id,
    paths: Object.fromEntries(
      locales.map((locale) => [
        locale,
        locale === defaultLocale
          ? id
          : englishOnly.has(id)
            ? undefined
            : id === '/contact-us.html'
              ? `${localeConfig[locale].prefix}/contact/`
              : `${localeConfig[locale].prefix}${id}`,
      ]),
    ) as Record<Locale, string | undefined>,
  }),
);
const byPath = new Map(
  routeRegistry.flatMap((route) =>
    Object.values(route.paths)
      .filter((path): path is string => !!path)
      .map((path) => [path, route] as const),
  ),
);

export function englishPath(pathname: string): string {
  return byPath.get(pathname)?.id ?? pathname;
}

export function translatedPath(
  pathname: string,
  locale: Locale,
): string | undefined {
  return byPath.get(pathname)?.paths[locale];
}

/** Authored internal links use route identity; assets, external and legal links stay intact. */
export function localizedPath(value: string, locale: Locale): string {
  if (!value.startsWith('/') || value.startsWith('//')) return value;
  const match = /^([^?#]*)(\?[^#]*)?(#.*)?$/.exec(value);
  if (!match) return value;
  const path = match[1]!;
  return `${translatedPath(path, locale) ?? path}${match[2] ?? ''}${match[3] ?? ''}`;
}

export const publishedPaths = routeRegistry.flatMap((route) =>
  Object.values(route.paths).filter((path): path is string => !!path),
);

/** One SSG locale parameter contract for home, contact and download entries. */
export function localizedStaticPaths() {
  return translatedLocales.map((locale) => ({
    params: { locale: localeConfig[locale].prefix.slice(1) },
  }));
}

export function localeDestinations(pathname: string) {
  return locales.map((locale) => ({
    locale,
    path: translatedPath(pathname, locale),
  }));
}
