/** Add a locale here, then supply its complete catalogs and authored page set. */
export const localeConfig = {
  en: { name: 'English', tag: 'en-US', prefix: '' },
  pl: { name: 'Polski', tag: 'pl-PL', prefix: '/pl' },
  uk: { name: 'Українська', tag: 'uk-UA', prefix: '/uk' },
  'pt-BR': { name: 'Português (Brasil)', tag: 'pt-BR', prefix: '/pt-br' },
} as const;
export type Locale = keyof typeof localeConfig;
export const locales = Object.keys(localeConfig) as Locale[];
export const defaultLocale = 'en' satisfies Locale;
export type TranslatedLocale = Exclude<Locale, typeof defaultLocale>;
export const localeTag = (locale: Locale) => localeConfig[locale].tag;
export function parseLocale(value: string | null | undefined): Locale {
  const normalized = value?.trim().replaceAll('_', '-').toLowerCase();
  if (!normalized) return defaultLocale;
  const exact = locales.find((locale) => locale.toLowerCase() === normalized);
  if (exact) return exact;
  // Only regionless supported languages accept regional variants. Portuguese
  // regions remain distinct; pt/PT must never silently select Brazilian copy.
  const base = normalized.split('-')[0];
  return locales.find((locale) => locale === base) ?? defaultLocale;
}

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

export const translatedLocales = locales.filter(
  (locale): locale is TranslatedLocale => locale !== defaultLocale,
);
