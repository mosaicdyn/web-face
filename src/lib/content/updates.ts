import type { Locale } from '../../i18n/routes';
import { assertIsoDate, assertRecord, assertText } from './validation';

export interface CsUpdate {
  date: string;
  gid: string;
  title: string;
  tags: string[];
  points: string[];
  matters?: string;
}

const dateLocales: Record<Locale, string> = { en: 'en-US', pl: 'pl-PL' };

export const STEAM_NEWS = 'https://store.steampowered.com/news/app/730/view/';

export function parseUpdates(input: unknown): CsUpdate[] {
  assertRecord(input, 'updates snapshot');
  assertText(input.source, 'updates.source');
  if (!Array.isArray(input.updates) || input.updates.length !== 50) {
    throw new Error(
      'updates.updates: expected the 50-entry editorial snapshot described by the page',
    );
  }
  const seen = new Set<string>();
  let previousDate = '9999-12-31';
  return input.updates.map((raw: unknown, index: number) => {
    const at = `updates[${index}]`;
    assertRecord(raw, at);
    assertIsoDate(raw.date, `${at}.date`);
    assertText(raw.gid, `${at}.gid`);
    assertText(raw.title, `${at}.title`);
    if (!/^\d{16}$/.test(raw.gid) || seen.has(raw.gid))
      throw new Error(`${at}.gid: expected a unique Steam announcement ID`);
    seen.add(raw.gid);
    if (raw.date > previousDate)
      throw new Error(`${at}.date: entries must be newest first`);
    previousDate = raw.date;
    for (const key of ['tags', 'points'] as const) {
      if (!Array.isArray(raw[key]) || !raw[key].length)
        throw new Error(`${at}.${key}: expected a non-empty list`);
      raw[key].forEach((text: unknown, item: number) =>
        assertText(text, `${at}.${key}[${item}]`),
      );
    }
    if (raw.matters !== undefined && raw.matters !== '')
      assertText(raw.matters, `${at}.matters`);
    return {
      date: raw.date,
      gid: raw.gid,
      title: raw.title,
      tags: raw.tags as string[],
      points: raw.points as string[],
      ...(raw.matters ? { matters: raw.matters as string } : {}),
    };
  });
}

export function niceDate(iso: string, locale: Locale = 'en') {
  assertIsoDate(iso, 'display date');
  return new Intl.DateTimeFormat(dateLocales[locale], {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
}

export function groupUpdates(
  updates: readonly CsUpdate[],
  locale: Locale = 'en',
) {
  const seenDates = new Map<string, number>();
  const months = new Map<string, { update: CsUpdate; id: string }[]>();
  for (const update of updates) {
    const number = (seenDates.get(update.date) ?? 0) + 1;
    seenDates.set(update.date, number);
    const id = `update-${update.date}${number > 1 ? `-${number}` : ''}`;
    const month = update.date.slice(0, 7);
    const entries = months.get(month) ?? [];
    entries.push({ update, id });
    months.set(month, entries);
  }
  return Array.from(months, ([month, entries]) => ({
    key: month,
    label: new Intl.DateTimeFormat(dateLocales[locale], {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(`${month}-01T00:00:00Z`)),
    entries,
  }));
}

/** Apply reviewed text only; provenance and exact coverage are build-time invariants. */
export function applyUpdateTranslations(
  updates: readonly CsUpdate[],
  overlay: unknown,
  sourceSha256: string,
): CsUpdate[] {
  assertRecord(overlay, 'updates PL overlay');
  if (overlay.locale !== 'pl' || overlay.sourceSha256 !== sourceSha256)
    throw new Error(
      'updates PL overlay: stale source snapshot or incorrect locale',
    );
  assertRecord(overlay.entries, 'updates PL entries');
  const entries = overlay.entries;
  const ids = new Set(updates.map((update) => update.gid));
  if (
    Object.keys(entries).length !== ids.size ||
    Object.keys(entries).some((id) => !ids.has(id))
  )
    throw new Error('updates PL overlay: missing or extra announcement IDs');
  return updates.map((update) => {
    const at = `updates PL ${update.gid}`;
    const translated = entries[update.gid];
    assertRecord(translated, at);
    if (
      Object.keys(translated).some(
        (key) => !['title', 'tags', 'points', 'matters'].includes(key),
      )
    )
      throw new Error(
        `${at}: translation may only contain presentation fields`,
      );
    assertText(translated.title, `${at}.title`);
    for (const key of ['tags', 'points'] as const) {
      if (
        !Array.isArray(translated[key]) ||
        translated[key].length !== update[key].length
      )
        throw new Error(
          `${at}.${key}: translation must preserve source item count`,
        );
      translated[key].forEach((value: unknown, index: number) =>
        assertText(value, `${at}.${key}[${index}]`),
      );
    }
    if (Boolean(translated.matters) !== Boolean(update.matters))
      throw new Error(
        `${at}.matters: translation must preserve the source explanation`,
      );
    if (update.matters) assertText(translated.matters, `${at}.matters`);
    return {
      ...update,
      title: translated.title,
      tags: [...(translated.tags as string[])],
      points: [...(translated.points as string[])],
      ...(update.matters ? { matters: translated.matters as string } : {}),
    };
  });
}
