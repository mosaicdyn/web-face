import { isDeepStrictEqual as same } from 'node:util';
import { safeArticle } from './articles.mjs';

const page = /^\/(?:binds|guides|lineups|tactics|setups)\/(?:[a-z0-9-]+\/)?$/;
const mapRoute = /^\/(?:tactics|setups)\/[a-z0-9-]+\/$/;
const locales = ['', 'uk/', 'pt-br/', 'pl/'];
const hasAll = (before, after) =>
  before.every((entry) => after.includes(entry));

function plain(text) {
  return typeof text === 'string' && !/[<>]|https?:|\.mp4\b/i.test(text);
}

// The trusted site's validators enforce IDs, field sets, map names, limits,
// locale coverage and counts. The release gate additionally freezes old maps,
// provenance and the reviewed set of public videos.
function mapAdditions(before, after, family) {
  const { maps, ...header } = after;
  const { maps: old, ...previous } = before;
  if (
    !same(header, previous) ||
    !Object.keys(old).every((k) => same(old[k], maps[k]))
  )
    return null;
  const added = Object.keys(maps).filter((k) => !Object.hasOwn(old, k));
  for (const key of added) {
    const map = maps[key];
    if (
      family === 'setups' &&
      (!same(map.freeDuo, []) ||
        !same(Object.keys(map).sort(), ['freeDuo', 'solo']))
    )
      return null;
    const rows = family === 'setups' ? map.solo : map;
    if (
      !rows.length ||
      !rows.every(
        (row) => plain(row.name) && (row.player == null || plain(row.player)),
      )
    )
      return null;
  }
  return added.map((key) => '/' + family + '/' + key + '/');
}

function routes(source) {
  const match = source.match(
    /^(?:\/\*\*(?:(?!\*\/)[\s\S])*\*\/\s*)?export const editorialRoutes = \[((?:\s*'\/[a-z0-9/-]+\/',?\s*)+)\] as const;\s*$/,
  );
  if (!match) throw new Error('Non-literal route registry');
  return [...match[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
}

function metadata(before, after, sitemap) {
  return (
    before.every((row) => after.some((next) => next.path === row.path)) &&
    after.every((row) => {
      const old = before.find((entry) => entry.path === row.path);
      if (same(old, row)) return true;
      return (
        page.test(row.path) &&
        /^\d{4}-\d\d-\d\d$/.test(row.lastmod) &&
        (!old || row.lastmod >= old.lastmod) &&
        (sitemap
          ? Object.keys(row).length === 2
          : Object.keys(row).length === 4 &&
            plain(row.title) &&
            plain(row.description))
      );
    })
  );
}

function classify(files, manifest) {
  const pages = new Set();
  const additions = [];
  let registered = [];
  let source = false;
  for (const { path, before, after } of files) {
    if (path.endsWith('/index.html')) {
      const route = '/' + path.replace(/^(?:pl|uk|pt-br)\//, '').slice(0, -10);
      if (!page.test(route) || !manifest.includes(path))
        return 'protected or untracked page';
      pages.add(path);
      continue;
    }
    if (!before) return 'new file outside an existing template';
    if (['docs/generated-files.json', 'sitemap.xml'].includes(path)) continue;
    if (path === 'src/data/editorial-routes.ts') {
      const old = routes(before);
      const next = routes(after);
      if (
        !same(
          old,
          next.filter((route) => old.includes(route)),
        )
      )
        return 'removed or reordered route';
      registered = next.filter((route) => !old.includes(route));
      continue;
    }
    if (!path.endsWith('.json')) {
      if (!safeArticle(path, before, after))
        return 'code, configuration or unsupported content';
      source = true;
      continue;
    }
    const old = JSON.parse(before);
    const next = JSON.parse(after);
    if (/^src\/data\/(sitemap|metadata-revisions)\.json$/.test(path)) {
      if (!metadata(old, next, path.endsWith('/sitemap.json')))
        return 'protected metadata';
      continue;
    }
    if (/^src\/i18n\/locales\/(pl|uk|pt-BR)\/provenance\.json$/.test(path)) {
      if (!same({ ...old, sources: next.sources }, next))
        return 'changed review provenance';
      continue;
    }
    const data = path.match(/^src\/data\/(tactics|setups)\/\1\.json$/);
    if (data) {
      const extra = mapAdditions(old, next, data[1]);
      if (!extra?.length) return 'map replacement or new media';
      additions.push(...extra);
    } else if (
      /^src\/data\/(tactics|setups)\/summaries\.(en|pl|uk|pt-BR)\.json$/.test(
        path,
      )
    ) {
      const summaries = path.startsWith('src/data/setups/')
        ? [...Object.values(next.solo), ...Object.values(next.duo)]
        : Object.values(next);
      if (!summaries.every(plain)) return 'non-text summary';
    } else return 'dependencies, configuration or unsupported data';
    source = true;
  }
  if (!source || !pages.size) return 'missing editorial source or output';
  if (
    !same(additions.sort(), registered.sort()) ||
    !registered.every(
      (route) =>
        mapRoute.test(route) &&
        locales.every((prefix) =>
          pages.has(prefix + route.slice(1) + 'index.html'),
        ),
    )
  )
    return 'incomplete map publication';
  const created = files.filter((f) => !f.before).map((f) => f.path);
  if (
    !same(
      created.sort(),
      registered
        .flatMap((route) =>
          locales.map((prefix) => prefix + route.slice(1) + 'index.html'),
        )
        .sort(),
    )
  )
    return 'unexpected new page';
  return null;
}

export function reviewReason(files, manifest) {
  try {
    if (files.some((f) => !f.after || f.after.includes('\0')))
      return 'deletion or binary data';
    const inventory = files.find((f) => f.path === 'docs/generated-files.json');
    if (inventory && !hasAll(JSON.parse(inventory.before), manifest))
      return 'removed published files';
    return classify(files, manifest);
  } catch {
    return 'unrecognized content format';
  }
}
