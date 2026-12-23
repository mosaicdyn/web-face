import type { TacticCopy } from '../../contracts';

export const tacticCopy: TacticCopy = {
  rounds: { pistol: 'Pistol', eco: 'Eco', force: 'Force buy', buy: 'Full buy' },
  intro: (map, total, t, ct) =>
    `RushB has ${total} ${map} tactics: ${t} for the T side and ${ct} for CT. Each card shows the round type the play is made for, the FACEIT tag where it applies and the idea in one sentence. Roles, utility, timings and video for every tactic are in the app.`,
  jump: 'Jump to a side',
  sideLabel: (side) => `${side} side tactics`,
  sideTitle: (map, side) => `${map} ${side} side tactics`,
  sideLead: (_map, count, side) =>
    side === 'T'
      ? `${count} attacking plays: executes, splits and fakes.`
      : `${count} defensive plays: stacks, aggressive pushes and retakes.`,
  moreTitle: (map) => `Play these ${map} tactics with your team`,
  moreLead: (map, total) =>
    `The app breaks down all ${total} ${map} tactics: who goes where, which grenades each player throws, the timings and a video of the round.`,
  lineups: {
    title: (map) => `${map} lineups`,
    text: 'Learn the smokes and flashes these tactics are built on — free, with video.',
    more: 'Open lineups',
  },
  setups: {
    title: 'Solo and duo setups',
    text: 'Playing without a full stack? Positions and utility for one or two players.',
    more: 'Setups',
  },
  download: {
    title: 'Get RushB',
    text: (map) =>
      `Every ${map} tactic with roles, utility and video on iPhone and Android.`,
    more: 'Download',
  },
  hubTitle: 'Tactics by map',
  hubLead: 'Every tactic of a map on one page, sorted by side and round type.',
  hubCard: {
    title: (map) => `${map} tactics`,
    text: (total, t, ct) => `${total} plays: ${t} for T and ${ct} for CT.`,
    more: 'Open',
  },
};
