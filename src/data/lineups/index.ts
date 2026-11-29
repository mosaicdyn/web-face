import source from './lineups-free.json';
import { parseLineupSnapshot } from '../../lib/content/lineups';

/** Ordered editorial map whitelist; introducing a map requires an explicit route/content review. */
export const MAP_ORDER = [
  'mirage',
  'inferno',
  'dust2',
  'ancient',
  'anubis',
  'nuke',
  'cache',
] as const;
export const lineups = parseLineupSnapshot(source, MAP_ORDER);
export type MapSlug = (typeof MAP_ORDER)[number];

export function getMap(slug: string) {
  const map = lineups.maps[slug];
  if (!map) throw new Error(`lineups: unknown map ${slug}`);
  return map;
}
