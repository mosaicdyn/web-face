import type { Locale } from './config';
import type { TacticCopy } from './contracts';
import { tacticCopy as en } from './locales/en/tactics';
import { tacticCopy as pl } from './locales/pl/tactics';
import { tacticCopy as uk } from './locales/uk/tactics';
import { tacticCopy as ptBR } from './locales/pt-BR/tactics';

const catalogs: Record<Locale, TacticCopy> = { en, pl, uk, 'pt-BR': ptBR };
export const tacticCopy = (locale: Locale): TacticCopy => catalogs[locale];
