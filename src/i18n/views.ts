import type { Locale } from './config';
import type { ViewCopy } from './contracts';
import { viewCopy as en } from './locales/en/views';
import { viewCopy as pl } from './locales/pl/views';
import { viewCopy as uk } from './locales/uk/views';
import { viewCopy as ptBR } from './locales/pt-BR/views';
const catalogs: Record<Locale, ViewCopy> = { en, pl, uk, 'pt-BR': ptBR };
export const getViewCopy = (locale: Locale): ViewCopy => catalogs[locale];
