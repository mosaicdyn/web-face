import type { Locale } from './config';
import type { InterfaceCopy } from './contracts';
import { interfaceCopy as en } from './locales/en/interface';
import { interfaceCopy as pl } from './locales/pl/interface';
import { interfaceCopy as uk } from './locales/uk/interface';
import { interfaceCopy as ptBR } from './locales/pt-BR/interface';
const catalogs: Record<Locale, InterfaceCopy> = { en, pl, uk, 'pt-BR': ptBR };
export const getInterfaceCopy = (locale: Locale): InterfaceCopy =>
  catalogs[locale];
export type { NavigationLabel } from './contracts';
