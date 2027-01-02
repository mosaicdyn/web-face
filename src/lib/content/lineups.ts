import type { Locale } from '../../i18n/config';
import {
  getVocabulary,
  grenadeName,
  throwTechnique,
  lineupTag,
} from '../../i18n/vocabulary';
import { lineupCopy, lineupTitle } from '../../i18n/lineups';
import { assertCount, assertRecord, assertText } from './validation';

import { GRENADE_ORDER, type GrenadeType, type Side } from './grenade-types';
export {
  GRENADE_ORDER,
  grenadeLabels,
  type GrenadeType,
  type Side,
} from './grenade-types';

export interface Lineup {
  side: Side;
  type: GrenadeType;
  from: string;
  to: string;
  throw: string;
  tag: string | null;
  video: string;
}

export interface LineupMap {
  label: string;
  total: number;
  free: number;
  lineups: Lineup[];
}

export interface LineupSnapshot {
  cdn: string;
  maps: Record<string, LineupMap>;
}

/** Read only the reviewed free-content snapshot; no runtime API/export is involved. */
export function parseLineupSnapshot(
  input: unknown,
  mapSlugs: readonly string[],
): LineupSnapshot {
  assertRecord(input, 'lineups');
  if (input.cdn !== 'https://cdn.cssensei.com/AllNewGrenades/') {
    throw new Error(
      'lineups.cdn: expected the reviewed HTTPS CDN origin and directory',
    );
  }
  assertRecord(input.maps, 'lineups.maps');
  const maps: Record<string, LineupMap> = {};
  if (Object.keys(input.maps).some((slug) => !mapSlugs.includes(slug))) {
    throw new Error('lineups.maps: unknown map slug requires route review');
  }
  for (const slug of mapSlugs) {
    const raw = input.maps[slug];
    const at = `lineups.maps.${slug}`;
    assertRecord(raw, at);
    assertText(raw.label, `${at}.label`);
    assertCount(raw.total, `${at}.total`);
    assertCount(raw.free, `${at}.free`);
    if (
      !Array.isArray(raw.lineups) ||
      raw.free === 0 ||
      raw.free !== raw.lineups.length ||
      raw.total < raw.free
    ) {
      throw new Error(
        `${at}: free count must match the exported lineups and not exceed total`,
      );
    }
    const rows: Lineup[] = raw.lineups.map((row: unknown, index: number) => {
      const where = `${at}.lineups[${index}]`;
      assertRecord(row, where);
      if (row.side !== 'T' && row.side !== 'CT')
        throw new Error(`${where}.side: expected T or CT`);
      if (!GRENADE_ORDER.includes(row.type as GrenadeType))
        throw new Error(`${where}.type: unknown grenade type`);
      for (const key of ['from', 'to', 'throw', 'video'] as const)
        assertText(row[key], `${where}.${key}`);
      if (row.tag !== null) assertText(row.tag, `${where}.tag`);
      if (
        !/^[a-zA-Z0-9_ .-]+\.mp4$/.test(row.video as string) ||
        (row.video as string).includes('..')
      ) {
        throw new Error(
          `${where}.video: expected a local MP4 filename, not a URL or traversal path`,
        );
      }
      return {
        side: row.side,
        type: row.type as GrenadeType,
        from: row.from as string,
        to: row.to as string,
        throw: row.throw as string,
        tag: row.tag as string | null,
        video: row.video as string,
      };
    });
    maps[slug] = {
      label: raw.label,
      total: raw.total,
      free: raw.free,
      lineups: rows,
    };
  }
  return { cdn: input.cdn, maps };
}

export interface LineupCard {
  title: string;
  typeLabel: string;
  tags: string[];
  throws: { label: string; technique: string; url: string }[];
}

export function groupLineupCards(
  rows: readonly Lineup[],
  cdn: string,
  locale: Locale = 'en',
): LineupCard[] {
  const groups = new Map<string, Lineup[]>();
  for (const row of rows) {
    const key = JSON.stringify([row.from, row.to]);
    const group = groups.get(key) ?? [];
    group.push(row);
    groups.set(key, group);
  }
  const copy = lineupCopy(locale);
  return Array.from(groups.values(), (group) => {
    const first = group[0]!;
    return {
      title: lineupTitle(first.to, first.from, first.type, first.side, locale),
      typeLabel: grenadeName(first.type, first.side, locale),
      tags: Array.from(
        new Set(
          group.flatMap((row) => (row.tag ? [lineupTag(row.tag, locale)] : [])),
        ),
      ).sort(),
      throws: group.map((row, index) => ({
        label: copy.watch(group.length === 1 ? undefined : index + 1),
        technique: throwTechnique(row.throw, locale),
        url: `${cdn}${encodeURIComponent(row.video)}`,
      })),
    };
  });
}

export function mapGroups(map: LineupMap, locale: Locale = 'en') {
  return (['T', 'CT'] as const)
    .map((side) => {
      const rows = map.lineups.filter((row) => row.side === side);
      return {
        side,
        count: rows.length,
        sideName: lineupCopy(locale).sideNames[side],
        groups: GRENADE_ORDER.map((type) => ({
          type,
          anchor: `${side.toLowerCase()}-${type}`,
          plural: getVocabulary(locale).grenades[type][1],
          rows: rows.filter((row) => row.type === type),
        })).filter((group) => group.rows.length),
      };
    })
    .filter((group) => group.count);
}

/** Free throws of one grenade type per map; the anchor opens its first group on the map page. */
export function typeMapLinks(
  maps: LineupSnapshot['maps'],
  type: GrenadeType,
): { slug: string; label: string; count: number; anchor: string }[] {
  return Object.entries(maps)
    .flatMap(([slug, map]) => {
      const groups = mapGroups(map)
        .flatMap((side) => side.groups)
        .filter((group) => group.type === type);
      const first = groups[0];
      if (!first) return [];
      return {
        slug,
        label: map.label,
        count: groups.reduce((sum, group) => sum + group.rows.length, 0),
        anchor: first.anchor,
      };
    })
    .sort((a, b) => a.label.localeCompare(b.label, 'en'));
}

export function popularLandingSpots(map: LineupMap) {
  const counts = new Map<string, number>();
  for (const row of map.lineups)
    counts.set(row.to, (counts.get(row.to) ?? 0) + 1);
  return Array.from(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([spot]) => spot);
}

/** Free smokes of one map: count and most frequent landing spots per side. */
export function smokeSummary(map: LineupMap) {
  const side = (name: Side) => {
    const rows = map.lineups.filter(
      (row) => row.side === name && row.type === 'smoke',
    );
    return {
      count: rows.length,
      spots: popularLandingSpots({ ...map, lineups: rows }),
    };
  };
  return { T: side('T'), CT: side('CT') };
}
