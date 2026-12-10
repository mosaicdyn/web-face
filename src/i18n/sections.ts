import type { Locale } from './config';
import type { SectionsCopy } from './contracts';
import { sectionCopy as en } from './locales/en/sections';
import { sectionCopy as pl } from './locales/pl/sections';
import { sectionCopy as uk } from './locales/uk/sections';
import { sectionCopy as ptBR } from './locales/pt-BR/sections';
const catalogs: Record<Locale, SectionsCopy> = { en, pl, uk, 'pt-BR': ptBR };
export const sectionCopy = (locale: Locale): SectionsCopy => catalogs[locale];
