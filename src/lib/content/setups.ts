import type { Side } from './grenade-types';
import { assertCount, assertRecord, assertText } from './validation';

export const POSITION_ORDER = ['A', 'Mid', 'B'] as const;
export type SetupPosition = (typeof POSITION_ORDER)[number];

/** Public facts of a paid solo setup. App text, utility, video and file names never enter the website. */
export interface SoloSetup {
  id: number;
  side: Side;
  position: SetupPosition;
  name: string;
  /** Spot the setup is played from, when the app names one. */
  player: string | null;
}

/** A duo setup that is free in the app, published with its video. */
export interface DuoSetup {
  id: number;
  side: Side;
  position: SetupPosition;
  name: string;
  video: string;
}

export interface SetupSnapshot {
  source: { table: string; exported: string };
  cdn: string;
  maps: Record<string, { solo: SoloSetup[]; freeDuo: DuoSetup[] }>;
}

const SOLO_KEYS = ['id', 'name', 'player', 'position', 'side'];
const DUO_KEYS = ['id', 'name', 'position', 'side', 'video'];
const MAX_SUMMARY = 200;

function parseRow(row: unknown, at: string, keys: string[], seen: Set<number>) {
  assertRecord(row, at);
  if (JSON.stringify(Object.keys(row).sort()) !== JSON.stringify(keys))
    throw new Error(
      `${at}: only public fields (${keys.join(', ')}) are allowed`,
    );
  assertCount(row.id, `${at}.id`);
  if (seen.has(row.id)) throw new Error(`${at}.id: duplicate setup`);
  seen.add(row.id);
  if (row.side !== 'T' && row.side !== 'CT')
    throw new Error(`${at}.side: expected T or CT`);
  if (!POSITION_ORDER.includes(row.position as SetupPosition))
    throw new Error(`${at}.position: expected A, Mid or B`);
  assertText(row.name, `${at}.name`);
  const side: Side = row.side;
  return {
    row,
    base: {
      id: row.id,
      side,
      position: row.position as SetupPosition,
      name: row.name,
    },
  };
}

/** Validate the reviewed snapshot: solo rows are metadata only, duo rows are free and carry a reviewed video path. */
export function parseSetupSnapshot(
  input: unknown,
  mapSlugs: readonly string[],
): SetupSnapshot {
  assertRecord(input, 'setups');
  assertRecord(input.source, 'setups.source');
  const { table, exported } = input.source;
  assertText(table, 'setups.source.table');
  assertText(exported, 'setups.source.exported');
  if (input.cdn !== 'https://cdn.cssensei.com/')
    throw new Error('setups.cdn: expected the reviewed HTTPS CDN origin');
  assertRecord(input.maps, 'setups.maps');
  if (Object.keys(input.maps).some((slug) => !mapSlugs.includes(slug)))
    throw new Error('setups.maps: unknown map slug requires route review');
  // Solo and duo ids come from separate tables, so each has its own sequence.
  const soloIds = new Set<number>();
  const duoIds = new Set<number>();
  const maps: SetupSnapshot['maps'] = {};
  for (const [slug, raw] of Object.entries(input.maps)) {
    const at = `setups.maps.${slug}`;
    assertRecord(raw, at);
    if (!Array.isArray(raw.solo) || raw.solo.length === 0)
      throw new Error(`${at}.solo: expected a non-empty list`);
    if (!Array.isArray(raw.freeDuo))
      throw new Error(`${at}.freeDuo: expected a list`);
    maps[slug] = {
      solo: raw.solo.map((value: unknown, index: number) => {
        const where = `${at}.solo[${index}]`;
        const { row, base } = parseRow(value, where, SOLO_KEYS, soloIds);
        if (row.player !== null) assertText(row.player, `${where}.player`);
        return { ...base, player: row.player as string | null };
      }),
      freeDuo: raw.freeDuo.map((value: unknown, index: number) => {
        const where = `${at}.freeDuo[${index}]`;
        const { row, base } = parseRow(value, where, DUO_KEYS, duoIds);
        assertText(row.video, `${where}.video`);
        if (!/^(Duo|Retakes)\/[a-z0-9_]+\.mp4$/.test(row.video))
          throw new Error(
            `${where}.video: expected a reviewed duo MP4 path, not a URL or traversal path`,
          );
        return { ...base, video: row.video };
      }),
    };
  }
  return { source: { table, exported }, cdn: input.cdn, maps };
}

/** Authored one-sentence summaries must cover exactly the published setups, in plain text. */
export function parseSetupSummaries(
  input: unknown,
  ids: readonly number[],
  location: string,
): Map<number, string> {
  assertRecord(input, location);
  const numeric = (a: number, b: number) => a - b;
  const keys = Object.keys(input).map(Number).sort(numeric);
  const expected = [...ids].sort(numeric);
  if (JSON.stringify(keys) !== JSON.stringify(expected))
    throw new Error(`${location}: summaries must cover exactly the setups`);
  return new Map(
    expected.map((id) => {
      const value = input[String(id)];
      assertText(value, `${location}.${id}`);
      if (/[<>]/.test(value) || value.length > MAX_SUMMARY)
        throw new Error(
          `${location}.${id}: expected plain text up to ${MAX_SUMMARY} characters`,
        );
      return [id, value];
    }),
  );
}

/** Rows of one side grouped by position (A → mid → B); empty positions are left out. */
export function groupByPosition<
  Row extends { side: Side; position: SetupPosition },
>(rows: readonly Row[], side: Side) {
  return POSITION_ORDER.map((position) => ({
    position,
    anchor: `${side.toLowerCase()}-${position.toLowerCase()}`,
    rows: rows.filter((row) => row.side === side && row.position === position),
  })).filter((group) => group.rows.length);
}
