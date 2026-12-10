import type { Locale } from './config';
import type { MediaCopy } from './contracts';
import { mediaCopy as en } from './locales/en/media';
import { mediaCopy as pl } from './locales/pl/media';
import { mediaCopy as uk } from './locales/uk/media';
import { mediaCopy as ptBR } from './locales/pt-BR/media';
const catalogs: Record<Locale, MediaCopy> = { en, pl, uk, 'pt-BR': ptBR };
export const getMediaCopy = (locale: Locale): MediaCopy => catalogs[locale];
