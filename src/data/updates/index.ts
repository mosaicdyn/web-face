import { createHash } from 'node:crypto';
import source from './updates.json';
import polishOverlay from './updates.pl.json';
import ukrainianOverlay from './updates.uk.json';
import brazilianOverlay from './updates.pt-BR.json';
import {
  applyUpdateTranslations,
  parseUpdates,
} from '../../lib/content/updates';
import type { Locale } from '../../i18n/config';

/** Local reviewed summaries, not a live external ingestion pipeline. */
export const updates = parseUpdates(source);
const sourceSha256 = createHash('sha256')
  .update(JSON.stringify(source))
  .digest('hex');
const updateCatalogs: Record<Locale, typeof updates> = {
  en: updates,
  pl: applyUpdateTranslations(updates, polishOverlay, sourceSha256, 'pl'),
  uk: applyUpdateTranslations(updates, ukrainianOverlay, sourceSha256, 'uk'),
  'pt-BR': applyUpdateTranslations(
    updates,
    brazilianOverlay,
    sourceSha256,
    'pt-BR',
  ),
};

export function getUpdates(locale: Locale = 'en') {
  return updateCatalogs[locale];
}
