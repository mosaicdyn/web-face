import { type Locale, localeTag } from './config';

/** Locale mechanics only. Sentence grammar and nouns belong to locale catalogs. */
export function formatNumber(
  value: number,
  locale: Locale,
  options?: Intl.NumberFormatOptions,
): string {
  return value.toLocaleString(localeTag(locale), options);
}

export const formatInteger = (value: number, locale: Locale = 'en'): string =>
  formatNumber(Math.round(value), locale);

export const formatDecimal = (
  value: number,
  locale: Locale,
  digits = 1,
): string =>
  formatNumber(value, locale, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });

export function pluralWord(
  locale: Locale,
  count: number,
  forms: { one: string; other: string } & Partial<
    Record<Intl.LDMLPluralRule, string>
  >,
): string {
  return (
    forms[new Intl.PluralRules(localeTag(locale)).select(count)] ?? forms.other
  );
}

export function formatDate(
  iso: string,
  locale: Locale,
  options: Intl.DateTimeFormatOptions = {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  },
): string {
  return new Intl.DateTimeFormat(localeTag(locale), {
    ...options,
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
}

export const formatMonth = (month: string, locale: Locale): string =>
  formatDate(`${month}-01`, locale, { month: 'long', year: 'numeric' });

export const formatList = (items: readonly string[], locale: Locale): string =>
  new Intl.ListFormat(localeTag(locale), {
    style: 'long',
    type: 'conjunction',
  }).format(items);
