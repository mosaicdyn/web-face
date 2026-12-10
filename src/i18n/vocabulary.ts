import type { Locale } from './config';
import type { VocabularyCopy } from './contracts';
import type { GrenadeType, Side } from '../lib/content/grenade-types';
import { vocabularyCopy as en } from './locales/en/vocabulary';
import { vocabularyCopy as pl } from './locales/pl/vocabulary';
import { vocabularyCopy as uk } from './locales/uk/vocabulary';
import { vocabularyCopy as ptBR } from './locales/pt-BR/vocabulary';

const catalogs: Record<Locale, VocabularyCopy> = { en, pl, uk, 'pt-BR': ptBR };
export const getVocabulary = (locale: Locale): VocabularyCopy =>
  catalogs[locale];
export const throwsCount = (count: number, locale: Locale): string =>
  catalogs[locale].formatThrows(count);

function reviewedTerm<K extends string>(
  terms: Record<K, string>,
  value: string,
  locale: Locale,
  kind: string,
): string {
  if (!Object.hasOwn(terms, value))
    throw new Error(
      `Unreviewed ${catalogs[locale].diagnosticName} ${kind}: ${value}`,
    );
  return terms[value as K];
}

/** Preserve exported separators, movement keys and immutable CS2 callouts. */
export function throwTechnique(value: string, locale: Locale = 'en'): string {
  if (locale === 'en') return value;
  return value
    .split(' · ')
    .map((part) =>
      part
        .split(' + ')
        .map((word) =>
          word === 'W' || word === 'D'
            ? word
            : reviewedTerm(
                catalogs[locale].techniques,
                word,
                locale,
                'throw technique',
              ),
        )
        .join(' + '),
    )
    .join(' · ');
}

export const lineupTag = (value: string, locale: Locale = 'en'): string =>
  locale === 'en'
    ? value
    : reviewedTerm(catalogs[locale].tags, value, locale, 'lineup tag');

export function grenadeName(
  type: GrenadeType,
  side: Side,
  locale: Locale,
): string {
  const copy = catalogs[locale];
  return type === 'molotov' && side === 'CT'
    ? (copy.incendiaryLabel ?? copy.grenades[type][0])
    : copy.grenades[type][0];
}
