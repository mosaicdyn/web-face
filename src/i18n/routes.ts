import { legacyRoutes } from '../data/compatibility';

/** Add a locale here, then supply its complete catalogs and authored page set. */
export const localeConfig = {
  en: { name: 'English', tag: 'en-US', prefix: '' },
  pl: { name: 'Polski', tag: 'pl-PL', prefix: '/pl' },
} as const;
export type Locale = keyof typeof localeConfig;
export const locales = Object.keys(localeConfig) as Locale[];
export const defaultLocale: Locale = 'en';
export const localeTag = (locale: Locale) => localeConfig[locale].tag;
export const parseLocale = (value: string | null | undefined): Locale =>
  locales.find((locale) => locale === value?.toLowerCase().split('-')[0]) ??
  defaultLocale;

const englishOnly = new Set([
  '/404.html',
  '/privacy.html',
  '/privacyas.html',
  '/privacygp.html',
  '/terms.html',
  '/termsas.html',
  '/termsgp.html',
]);
export const routeRegistry = legacyRoutes.map((id) => ({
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
}));
const byPath = new Map(
  routeRegistry.flatMap((route) =>
    Object.values(route.paths)
      .filter((path): path is string => !!path)
      .map((path) => [path, route] as const),
  ),
);

export function localeFromPath(pathname: string): Locale {
  return (
    locales.find((locale) => {
      const prefix = localeConfig[locale].prefix;
      return (
        prefix && (pathname === prefix || pathname.startsWith(`${prefix}/`))
      );
    }) ?? defaultLocale
  );
}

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
