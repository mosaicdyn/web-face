import type { Side } from './grenade-types';
import { assertCount, assertRecord, assertText } from './validation';

export const ROUND_ORDER = ['pistol', 'eco', 'force', 'buy'] as const;
export type TacticRound = (typeof ROUND_ORDER)[number];

/** Public facts of an app tactic. Paid breakdowns (text, roles, utility, video) never enter the website. */
export interface Tactic {
  id: number;
  side: Side;
  name: string;
  rounds: TacticRound[];
  faceit: boolean;
}

export interface TacticSnapshot {
  source: { table: string; version: string; exported: string };
  maps: Record<string, Tactic[]>;
}

const TACTIC_KEYS = ['faceit', 'id', 'name', 'rounds', 'side'];
const MAX_SUMMARY = 200;

/** Validate the reviewed metadata-only snapshot; unknown fields such as text, file or url are rejected. */
export function parseTacticSnapshot(
  input: unknown,
  mapSlugs: readonly string[],
): TacticSnapshot {
  assertRecord(input, 'tactics');
  assertRecord(input.source, 'tactics.source');
  const { table, version, exported } = input.source;
  assertText(table, 'tactics.source.table');
  assertText(version, 'tactics.source.version');
  assertText(exported, 'tactics.source.exported');
  assertRecord(input.maps, 'tactics.maps');
  if (Object.keys(input.maps).some((slug) => !mapSlugs.includes(slug)))
    throw new Error('tactics.maps: unknown map slug requires route review');
  const seen = new Set<number>();
  const maps: Record<string, Tactic[]> = {};
  for (const [slug, rows] of Object.entries(input.maps)) {
    if (!Array.isArray(rows) || rows.length === 0)
      throw new Error(`tactics.maps.${slug}: expected a non-empty list`);
    maps[slug] = rows.map((row: unknown, index: number) => {
      const at = `tactics.maps.${slug}[${index}]`;
      assertRecord(row, at);
      if (
        JSON.stringify(Object.keys(row).sort()) !== JSON.stringify(TACTIC_KEYS)
      )
        throw new Error(
          `${at}: only public fields (${TACTIC_KEYS.join(', ')}) are allowed`,
        );
      assertCount(row.id, `${at}.id`);
      if (seen.has(row.id)) throw new Error(`${at}.id: duplicate tactic`);
      seen.add(row.id);
      if (row.side !== 'T' && row.side !== 'CT')
        throw new Error(`${at}.side: expected T or CT`);
      assertText(row.name, `${at}.name`);
      if (typeof row.faceit !== 'boolean')
        throw new Error(`${at}.faceit: expected a boolean`);
      if (
        !Array.isArray(row.rounds) ||
        row.rounds.length === 0 ||
        row.rounds.some((round) => !ROUND_ORDER.includes(round)) ||
        new Set(row.rounds).size !== row.rounds.length
      )
        throw new Error(`${at}.rounds: expected unique known round types`);
      const rounds: unknown[] = row.rounds;
      return {
        id: row.id,
        side: row.side,
        name: row.name,
        rounds: ROUND_ORDER.filter((round) => rounds.includes(round)),
        faceit: row.faceit,
      };
    });
  }
  return { source: { table, version, exported }, maps };
}

/** Authored one-sentence summaries must cover exactly the published tactics, in plain text. */
export function parseTacticSummaries(
  input: unknown,
  ids: readonly number[],
  location: string,
): Map<number, string> {
  assertRecord(input, location);
  const keys = Object.keys(input)
    .map(Number)
    .sort((a, b) => a - b);
  const expected = [...ids].sort((a, b) => a - b);
  if (JSON.stringify(keys) !== JSON.stringify(expected))
    throw new Error(`${location}: summaries must cover exactly the tactics`);
  const summaries = new Map<number, string>();
  for (const id of expected) {
    const value = input[String(id)];
    assertText(value, `${location}.${id}`);
    if (/[<>]/.test(value) || value.length > MAX_SUMMARY)
      throw new Error(
        `${location}.${id}: expected plain text up to ${MAX_SUMMARY} characters`,
      );
    summaries.set(id, value);
  }
  return summaries;
}

/** Earlier round types first (pistol → eco → force → full buy), stable within a type. */
export function sortByRound(rows: readonly Tactic[]): Tactic[] {
  return [...rows].sort(
    (a, b) =>
      ROUND_ORDER.indexOf(a.rounds[0]!) - ROUND_ORDER.indexOf(b.rounds[0]!),
  );
}
