import type { SetupCopy } from '../../contracts';

export const setupCopy: SetupCopy = {
  positions: { A: 'A site', Mid: 'Mid', B: 'B site' },
  intro: (map, total, ct, t, duo) =>
    `RushB has ${total} solo ${map} setups: ${ct} for CT and ${t} for the T side. Each card tells you what the setup is for and, on CT, which position it is played from.${duo > 0 ? ` Below them are ${duo} free duo setups with video.` : ''} Grenades, throw details and video for every solo setup are in the app.`,
  jump: 'Jump to a position',
  groupTitle: (side, position) => `${side} setups: ${position}`,
  sideTitle: (map, side) => `${map} ${side} setups`,
  sideLead: (count, side) =>
    side === 'CT'
      ? `${count} ways to hold your position, take early info or fight for mid.`
      : `${count} ways to take space, find the entry or support an execute on your own.`,
  solo: 'Solo',
  player: (spot) => `${spot} player`,
  duoTitle: (map) => `Free ${map} duo setups`,
  duoLead: 'Two players, one plan. Watch the video and try it with a friend.',
  duoJump: 'Free duo setups',
  sideLabel: (side) => `${side} side`,
  watch: 'Watch the video',
  moreTitle: (map) => `Play these ${map} setups`,
  moreLead: (map, total) =>
    `The app breaks down all ${total} solo ${map} setups: which grenades you need, where to throw them from and a video of each one.`,
  lineups: {
    title: (map) => `${map} lineups`,
    text: 'Smokes, flashes and molotovs for the same positions — free, with video.',
    more: 'Open lineups',
  },
  tactics: {
    title: (map) => `${map} tactics`,
    text: 'Got a full team? Executes, splits and fakes for five players.',
    more: 'Open tactics',
  },
  download: {
    title: 'Get RushB',
    text: (map) =>
      `Every ${map} setup with grenades and video on iPhone and Android.`,
    more: 'Download',
  },
  hubTitle: 'Setups by map',
  hubLead:
    'Every solo setup of a map on one page, sorted by side and position.',
  hubCard: {
    title: (map) => `${map} setups`,
    text: (total, ct, t, duo) =>
      `${total} solo setups: ${ct} for CT and ${t} for T.${duo > 0 ? ` Plus ${duo} free duo setups with video.` : ''}`,
    more: 'Open',
  },
};
