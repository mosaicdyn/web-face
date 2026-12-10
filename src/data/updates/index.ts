import { createHash } from 'node:crypto';
import source from './updates.json';
import polishOverlay from './updates.pl.json';
import {
  applyUpdateTranslations,
  parseUpdates,
} from '../../lib/content/updates';
import type { Locale } from '../../i18n/routes';

/** Local reviewed summaries, not a live external ingestion pipeline. */
export const updates = parseUpdates(source);
const sourceSha256 = createHash('sha256')
  .update(JSON.stringify(source))
  .digest('hex');
const polishUpdates = applyUpdateTranslations(
  updates,
  polishOverlay,
  sourceSha256,
);

const updateCatalogs: Record<Locale, typeof updates> = {
  en: updates,
  pl: polishUpdates,
};

export function getUpdates(locale: Locale = 'en') {
  return updateCatalogs[locale];
}
