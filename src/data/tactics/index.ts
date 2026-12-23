import source from './tactics.json';
import en from './summaries.en.json';
import pl from './summaries.pl.json';
import uk from './summaries.uk.json';
import ptBR from './summaries.pt-BR.json';
import { MAP_ORDER, getMap } from '../lineups';
import type { Locale } from '../../i18n/config';
import {
  parseTacticSnapshot,
  parseTacticSummaries,
  type Tactic,
} from '../../lib/content/tactics';

export const tactics = parseTacticSnapshot(source, MAP_ORDER);

/** Maps with a published tactics page, in the editorial map order. */
export const TACTIC_MAPS = MAP_ORDER.filter((slug) => tactics.maps[slug]);

const ids = Object.values(tactics.maps)
  .flat()
  .map((row) => row.id);
const summaries: Record<Locale, Map<number, string>> = {
  en: parseTacticSummaries(en, ids, 'tactics summaries en'),
  pl: parseTacticSummaries(pl, ids, 'tactics summaries pl'),
  uk: parseTacticSummaries(uk, ids, 'tactics summaries uk'),
  'pt-BR': parseTacticSummaries(ptBR, ids, 'tactics summaries pt-BR'),
};

export function getTacticMap(slug: string) {
  const rows = tactics.maps[slug];
  if (!rows) throw new Error(`tactics: unknown map ${slug}`);
  const t = rows.filter((row) => row.side === 'T').length;
  return {
    slug,
    label: getMap(slug).label,
    rows,
    total: rows.length,
    t,
    ct: rows.length - t,
  };
}

export const tacticSummary = (tactic: Tactic, locale: Locale): string =>
  summaries[locale].get(tactic.id)!;
