import source from './setups.json';
import en from './summaries.en.json';
import pl from './summaries.pl.json';
import uk from './summaries.uk.json';
import ptBR from './summaries.pt-BR.json';
import { MAP_ORDER, getMap } from '../lineups';
import type { Locale } from '../../i18n/config';
import {
  parseSetupSnapshot,
  parseSetupSummaries,
} from '../../lib/content/setups';

export const setups = parseSetupSnapshot(source, MAP_ORDER);

/** Maps with a published setups page, in the editorial map order. */
export const SETUP_MAPS = MAP_ORDER.filter((slug) => setups.maps[slug]);

const ids = (kind: 'solo' | 'freeDuo') =>
  Object.values(setups.maps).flatMap((map) => map[kind].map((row) => row.id));
const parse = (input: { solo: unknown; duo: unknown }, locale: Locale) => ({
  solo: parseSetupSummaries(input.solo, ids('solo'), `solo setups ${locale}`),
  duo: parseSetupSummaries(input.duo, ids('freeDuo'), `duo setups ${locale}`),
});
const summaries: Record<Locale, ReturnType<typeof parse>> = {
  en: parse(en, 'en'),
  pl: parse(pl, 'pl'),
  uk: parse(uk, 'uk'),
  'pt-BR': parse(ptBR, 'pt-BR'),
};

export function getSetupMap(slug: string) {
  const map = setups.maps[slug];
  if (!map) throw new Error(`setups: unknown map ${slug}`);
  const t = map.solo.filter((row) => row.side === 'T').length;
  return {
    slug,
    label: getMap(slug).label,
    solo: map.solo,
    freeDuo: map.freeDuo,
    total: map.solo.length,
    t,
    ct: map.solo.length - t,
  };
}

export const setupSummary = (
  kind: 'solo' | 'duo',
  id: number,
  locale: Locale,
): string => summaries[locale][kind].get(id)!;
