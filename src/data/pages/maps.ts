import type { ContentPage } from './types';
import { getMap, MAP_ORDER } from '../lineups';
import { GRENADE_ORDER, grenadeLabels } from '../../lib/content/lineups';

/** Metadata and visible counts share the same validated, free-only export as the cards. */
export const mapsPages: ContentPage[] = MAP_ORDER.map((slug) => {
  const map = getMap(slug);
  const types = GRENADE_ORDER.filter((type) =>
    map.lineups.some((row) => row.type === type),
  ).map((type) => grenadeLabels[type][1]);
  const typesText = `${types.slice(0, -1).join(', ')} and ${types.at(-1)}`;
  return {
    slug: `lineups/${slug}/`,
    nav: 'Nades',
    title: `${map.label} Smokes & Nades for CS2 – Free Lineups | RushB`,
    description: `${map.free} free ${map.label} lineups with video: ${typesText} for T and CT, with where to stand, where the nade lands and how to throw it.`,
    crumb: map.label,
    crumbs: [['Nades', 'lineups/']],
    h1: `${map.label} <span class="accent">smokes &amp; nades</span>`,
    lead: `Free ${map.label} lineups for T and CT: ${typesText}. Pick a spot, watch the throw and land it in your next match.`,
    stats: [
      [String(map.free), 'free lineups with video'],
      [String(map.total), 'in the app'],
      ['T&nbsp;/&nbsp;CT', 'both sides'],
    ],
    screens: [
      [
        'screen-nades-single.webp',
        'RushB app: single grenade lineups on the radar',
      ],
      [
        'screen-lineup-single.webp',
        'RushB app: smoke lineup with throw type and screenshot breakdown',
      ],
      [
        'screen-nade-filters.webp',
        'RushB app: nade filters for retakes, insta smokes and one-way smokes',
      ],
    ],
    faq: [
      [
        `Are these ${map.label} lineups free?`,
        `<p>Yes. The ${map.free} lineups on this page are free to watch. RushB has ${map.total} ${map.label} lineups in total — the rest, and the combos, are in the app with RushB Pro.</p>`,
      ],
      [
        `How do I practise ${map.label} smokes?`,
        `<p>Start an offline match on ${map.label} with unlimited nades and the grenade camera, then repeat each throw with <code>sv_rethrow_last_grenade</code>. The full setup is in our guide <a href="/guides/cs2-practice-commands/">how to practice nades in CS2</a>.</p>`,
      ],
      [
        `Is ${map.label} in the CS2 map pool?`,
        slug === 'cache'
          ? '<p>Yes. Cache came back to the Active Duty pool on July 8, 2026, in place of Overpass. It is one of the seven maps of Premier and the pro scene.</p>'
          : `<p>Yes. ${map.label} is one of the seven maps of the Active Duty pool, which is used in Premier and at Majors.</p>`,
      ],
    ],
    bodyKey: 'map',
  };
});
