import type { Locale } from './config';
import type { LineupCopy } from './contracts';
import { lineupCopy as en } from './locales/en/lineups';
import { lineupCopy as pl } from './locales/pl/lineups';
import { lineupCopy as uk } from './locales/uk/lineups';
import { lineupCopy as ptBR } from './locales/pt-BR/lineups';
import type { GrenadeType, Side } from '../lib/content/grenade-types';
import { getVocabulary } from './vocabulary';
const catalogs: Record<Locale, LineupCopy> = { en, pl, uk, 'pt-BR': ptBR };
export const lineupCopy = (locale: Locale): LineupCopy => catalogs[locale];
export function lineupTitle(
  to: string,
  from: string,
  type: GrenadeType,
  side: Side,
  locale: Locale,
): string {
  const vocabulary = getVocabulary(locale);
  const word =
    type === 'molotov' && side === 'CT'
      ? vocabulary.incendiaryTitle
      : vocabulary.titleWords[type];
  return catalogs[locale].cardTitle(to, from, word);
}
