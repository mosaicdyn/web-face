import type { ContentPage } from './types';
import { TACTIC_MAPS, getTacticMap } from '../tactics';

/** One page per map with published tactics; counts come from the validated snapshot. */
export const tacticMapPages: ContentPage[] = TACTIC_MAPS.map((slug) => {
  const map = getTacticMap(slug);
  return {
    slug: `tactics/${slug}/`,
    nav: 'Tactics',
    title: `CS2 ${map.label} Tactics: ${map.total} T & CT Strats | RushB`,
    description: `${map.total} ${map.label} tactics from the RushB app: ${map.t} T-side executes, splits and fakes and ${map.ct} CT plays for pistol, eco, force and full-buy rounds.`,
    crumb: map.label,
    crumbs: [['Tactics', 'tactics/']],
    h1: `${map.label} <span class="accent">tactics</span> for CS2`,
    lead: `${map.t} T-side and ${map.ct} CT-side plays for ${map.label}, sorted by side and round type. Pick a plan for your next round — the full breakdown is in the app.`,
    stats: [
      [String(map.total), 'tactics in the app'],
      [String(map.t), 'T side'],
      [String(map.ct), 'CT side'],
    ],
    screens: [
      [
        'screen-tactics-list.webp',
        'RushB app: tactics for Mirage filtered by buy, pistol, eco and force rounds',
      ],
      [
        'screen-triple.webp',
        'RushB app: triple executes for A site, mid and B site',
      ],
    ],
    faq: [
      [
        `Which ${map.label} tactics should I start with?`,
        `<p>Start with the round you play most. On pistol rounds, pick one of the pistol plays for your side; with a full buy, use a split or an execute and learn its smokes first in the free <a href="/lineups/${slug}/">${map.label} lineups</a>.</p>`,
      ],
      [
        `Do these ${map.label} tactics work on FACEIT and in Premier?`,
        '<p>Yes. The plays tagged FACEIT are picked for pugs and work with one short call. The others come from team play and work best when all five players know the plan.</p>',
      ],
      [
        `Are the ${map.label} tactics free?`,
        `<p>This list is free to read. The full breakdown of each tactic — player roles, the grenades each player throws, timings and video — is in the RushB app, which is free to download; some content requires RushB Pro.</p>`,
      ],
    ],
    bodyKey: 'map-tactics',
  };
});
