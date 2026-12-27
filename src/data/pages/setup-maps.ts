import type { ContentPage } from './types';
import { SETUP_MAPS, getSetupMap } from '../setups';

/** One page per map with published setups; counts come from the validated snapshot. */
export function setupMapPage(map: ReturnType<typeof getSetupMap>): ContentPage {
  const { slug } = map;
  const hasDuo = map.freeDuo.length > 0;
  return {
    slug: `setups/${slug}/`,
    nav: 'Setups',
    title: `CS2 ${map.label} Setups: CT & T Solo Positions | RushB`,
    description: `${map.total} solo ${map.label} setups from the RushB app: ${map.ct} for CT and ${map.t} for T, sorted by A site, mid and B site${hasDuo ? ', plus free duo setups with video' : ''}.`,
    crumb: map.label,
    crumbs: [['Setups', 'setups/']],
    h1: `${map.label} <span class="accent">setups</span> for CS2`,
    lead: `${map.ct} CT and ${map.t} T setups you can play alone on ${map.label}, sorted by position${hasDuo ? `, plus ${map.freeDuo.length} free duo setups with video` : ''}.`,
    stats: [
      [String(map.total), 'solo setups in the app'],
      [String(map.ct), 'CT side'],
      [String(map.t), 'T side'],
    ],
    screens: [
      [
        'screen-solo.webp',
        'RushB app: solo play setups for A site, mid and B site',
      ],
      ['screen-duo.webp', 'RushB app: duo setups for A site, mid and B site'],
    ],
    faq: [
      [
        `Which ${map.label} setup should I start with?`,
        `<p>Start with the position you play most. On CT, pick one setup for your spot; on T, learn one way to take mid and one for the site you usually attack. Then add the smokes and flashes from the free <a href="/lineups/${slug}/">${map.label} lineups</a>.</p>`,
      ],
      [
        `Do these ${map.label} setups work in solo queue?`,
        '<p>Yes. A solo setup is a plan for one player: you can play it without a full stack, and a short call to your teammates makes it stronger. Do not repeat the same setup every round, or the enemy will expect it.</p>',
      ],
      [
        `Are the ${map.label} setups free?`,
        `<p>This list is free to read${hasDuo ? ', and the duo setups on this page come with a free video' : ''}. The full breakdown of each solo setup — the grenades you need, how to throw them and the video — is in the RushB app, which is free to download; some content requires RushB Pro.</p>`,
      ],
    ],
    bodyKey: 'map-setups',
  };
}

export const setupMapPages = SETUP_MAPS.map((slug) =>
  setupMapPage(getSetupMap(slug)),
);
