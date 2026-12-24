import type { Locale } from '../i18n/config';
import type { BodyKey } from '../data/pages/types';
import type { BodyCatalog } from './types';
import { bodies as en } from './en';
import { bodies as pl } from './pl';
import { bodies as uk } from './uk';
import { bodies as ptBR } from './pt-BR';

const catalogs: Record<Locale, BodyCatalog> = { en, pl, uk, 'pt-BR': ptBR };
export function getContentBody(key: BodyKey, locale: Locale) {
  return key === 'map' ||
    key === 'map-tactics' ||
    key === 'map-setups' ||
    key === 'faq'
    ? null
    : catalogs[locale][key];
}
