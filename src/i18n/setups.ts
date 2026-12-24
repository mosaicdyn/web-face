import type { Locale } from './config';
import type { SetupCopy } from './contracts';
import { setupCopy as en } from './locales/en/setups';
import { setupCopy as pl } from './locales/pl/setups';
import { setupCopy as uk } from './locales/uk/setups';
import { setupCopy as ptBR } from './locales/pt-BR/setups';

const catalogs: Record<Locale, SetupCopy> = { en, pl, uk, 'pt-BR': ptBR };
export const setupCopy = (locale: Locale): SetupCopy => catalogs[locale];
