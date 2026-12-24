import type { SectionsCopy } from '../../contracts';

export const sectionCopy: SectionsCopy = {
  open: 'Open',
  grenades: [
    {
      slug: 'smokes',
      kicker: 'Smoke',
      title: 'Smoke lineups',
      text: 'Block vision on chokepoints, cut rotations and take sites with one-ways, execute smokes and retake smokes.',
    },
    {
      slug: 'flashes',
      kicker: 'Flashbang',
      title: 'Flash lineups',
      text: 'Pop flashes for entries, flashes for your teammates and safe flashes you can throw without blinding yourself.',
    },
    {
      slug: 'he-grenades',
      kicker: 'HE grenade',
      title: 'HE grenade lineups',
      text: 'Damage stacked defenders, finish low players and open a smoke for a moment with a well-timed HE.',
    },
    {
      slug: 'molotovs',
      kicker: 'Molotov / Incendiary',
      title: 'Molotov lineups',
      text: 'Clear close corners, stop pushes and delay a defuse with molotovs and incendiaries thrown from safe spots.',
    },
  ],
  landingSpots: {
    title: 'CS2 grenade spots by map',
    lead: 'The callouts each side throws at most in our free lineups, starting with the most common. Open a map to see where to stand for each throw.',
    map: 'Map',
    sides: { T: 'T side', CT: 'CT side' },
    link: (map) => `${map} lineups`,
  },
  updates: {
    intro:
      'Valve ships a Counter-Strike 2 update every week or two. Below are the last 50, newest first, in plain words: what changed, and for the updates that touch maps, grenades or gameplay, what it means for your game. Each one links to Valve’s official notes on Steam.',
    jump: 'Jump to a month',
    heading: 'Keep your lineups up to date',
    matters: 'What it means for you:',
    source: 'Official patch notes on Steam →',
    tiles: [
      {
        kicker: 'Nades',
        title: 'Free lineups by map',
        text: 'Smokes, flashes, molotovs and HE grenades with video for the seven competitive maps.',
        more: 'Open',
      },
      {
        kicker: 'Practice',
        title: 'How to practice nades',
        text: 'Re-test a lineup after an update in two minutes: unlimited nades, grenade camera, rethrow.',
        more: 'Read',
      },
      {
        kicker: 'Binds',
        title: 'CS2 binds that still work',
        text: 'Grenade binds, the mouse-wheel jump and why the jump-throw bind is gone.',
        more: 'Read',
      },
    ],
  },
  jumpThrow: {
    heading: 'About jump-throw binds.',
    beforeCode:
      'Since the August 2024 update, binds that combine more than one movement or attack action (for example a jump-throw or null bind) no longer work on Valve servers. Valve made the jump-throw reliable without a bind: jump and release the grenade at the same time. A single-action bind such as',
    afterCode: 'is still fine.',
  },
};
