import type { LineupCopy } from '../../contracts';
import { grenadeLabels } from '../../../lib/content/grenade-types';

export const lineupCopy: LineupCopy = {
  sideNames: { T: 'Terrorist', CT: 'Counter-Terrorist' },
  cardTitle: (to, from, grenade) =>
    `${to} ${grenade}${from !== to ? ` from ${from}` : ''}`,
  watch: (index) => (index ? `Watch throw ${index}` : 'Watch the throw'),
  intro: (map, free, t, ct, destinations) =>
    `These are the free ${map} lineups from RushB: ${free} throws with video — ${t} for the T side and ${ct} for CT. Most of them land on ${destinations}. Every card shows where to stand, where the nade lands and how to throw it.`,
  smokeIntro: (map, total, t, ct, tSpots, ctSpots) =>
    `${map} smoke lineups on this page: ${total}, with ${t} for the T side and ${ct} for CT. T side smokes cover spots such as ${tSpots}; CT smokes cover spots such as ${ctSpots}.`,
  jump: 'Jump to a group',
  sideTitle: (map, side) => `${map} ${side} side lineups`,
  sideLead: (count, _side, name) =>
    `${count} free ${name} lineups. Press Watch to see the full throw.`,
  groupTitle: (side, plural) => `${side} side ${plural}`,
  typeMaps: {
    titles: {
      smoke: 'Smoke lineups by map',
      flash: 'Flash lineups by map',
      molotov: 'Molotov lineups by map',
      he: 'HE grenade lineups by map',
    },
    lead: 'Free throws with video. Pick a map to see where to stand and where each nade lands.',
    link: (map, type) => `${map} ${grenadeLabels[type][1]}`,
  },
  moreTitle: (map, extra) => `${extra} more ${map} lineups in RushB`,
  moreLead: (map, total) =>
    `The app has ${total} ${map} lineups, plus combos — sets of nades for one play — and filters for one-ways, insta smokes and retakes.`,
  practice: {
    title: 'Practise faster',
    text: 'Unlimited nades, the grenade camera and a rethrow key: set up in two minutes.',
    more: 'Practice guide',
  },
  maps: {
    title: 'Other maps',
    text: 'Free lineups with video for the rest of the competitive map pool.',
    more: 'All maps',
  },
  download: {
    title: 'Get RushB',
    text: (map, total) =>
      `All ${total} ${map} lineups, combos and filters on iPhone and Android.`,
    more: 'Download',
  },
};
