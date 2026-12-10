import type { Locale } from './config';
import type { Messages } from './contracts';
import { messageCopy as en } from './locales/en/messages';
import { messageCopy as pl } from './locales/pl/messages';
import { messageCopy as uk } from './locales/uk/messages';
import { messageCopy as ptBR } from './locales/pt-BR/messages';
const catalogs: Record<Locale, Messages> = { en, pl, uk, 'pt-BR': ptBR };
export const messages = (locale: Locale): Messages => catalogs[locale];
