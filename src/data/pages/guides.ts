import type { ContentPage } from './types';

export const guidesPages = [
  {
    slug: 'binds/',
    nav: 'Binds',
    title: 'CS2 Binds: Grenade Binds & Console Commands | RushB',
    description:
      'CS2 binds that still work in 2026: one key for each grenade, mouse-wheel jump, how to throw nades faster and why the jump-throw bind no longer works.',
    crumb: 'Binds',
    h1: 'CS2 <span class="accent">binds</span> &amp; grenade binds',
    lead: 'Binds that still work on Valve servers, one key for each grenade and the console basics — plus why you no longer need a jump-throw bind.',
    screens: [
      ['screen-binds.webp', 'RushB app: binds section with copyable commands'],
    ],
    faq: [
      [
        'Does the jump-throw bind still work in CS2?',
        '<p>Not on Valve servers. Since the August 2024 update, binds that combine more than one movement or attack action are blocked, and players who automate several actions from one key may be kicked. Valve made the jump-throw reliable without a bind.</p>',
      ],
      [
        'How do I enable the console in CS2?',
        '<p>Settings → Game → Enable Developer Console (~). Then press <code>~</code> in the game.</p>',
      ],
      [
        'Can I use practice commands in matchmaking?',
        '<p>No. Commands that need <code>sv_cheats 1</code>, such as <code>sv_rethrow_last_grenade</code> or <code>noclip</code>, only work on your own server or in an offline match.</p>',
      ],
      [
        'How do I bind grenades to separate keys in CS2?',
        '<p>Use the slot commands: <code>slot6</code> is the HE grenade, <code>slot7</code> the flashbang, <code>slot8</code> the smoke, <code>slot9</code> the decoy and <code>slot10</code> the molotov or incendiary. For example, <code>bind x "slot8"</code> puts the smoke on X.</p>',
      ],
      [
        'Where do I save binds so I don’t type them every time?',
        '<p>Put them in an autoexec config file in your CS2 cfg folder and add <code>+exec autoexec</code> to the game’s launch options in Steam.</p>',
      ],
    ],
    bodyKey: 'binds',
  },
  {
    slug: 'guides/',
    nav: '',
    title: 'CS2 Guides: Nades, Binds & Practice | RushB',
    description:
      'Free CS2 guides from the RushB team: how to practice nades, practice commands, grenade binds and smoke lineups for the competitive map pool.',
    crumb: 'Guides',
    h1: 'CS2 <span class="accent">guides</span>',
    lead: 'Practical guides from the RushB team: how to practise nades, the commands and binds you need, and the lineups worth learning first.',
    screens: [
      [
        'screen-lineup-single.webp',
        'RushB app: B site smoke lineup with throw type and screenshot breakdown',
      ],
      [
        'screen-nades-single.webp',
        'RushB app: single grenade lineups on the Mirage radar',
      ],
      [
        'screen-tactics-list.webp',
        'RushB app: tactics for Mirage filtered by buy, pistol, eco and force rounds',
      ],
    ],
    bodyKey: 'guides',
  },
  {
    slug: 'guides/cs2-practice-commands/',
    nav: '',
    title: 'CS2 Practice Commands: Grenade Camera & Rethrow | RushB',
    description:
      'CS2 practice commands for nades: turn on the grenade camera, rethrow your last grenade, get infinite nades, clear smokes. Copy-paste config and binds.',
    crumb: 'Practice nades',
    crumbs: [['Guides', 'guides/']],
    h1: 'How to <span class="accent">practice nades</span> in CS2',
    lead: 'Unlimited grenades, a camera that shows where each nade lands and a key that repeats your last throw — set up in two minutes, offline or with friends.',
    published: '2026-11-26',
    updated: '2027-01-02',
    article: true,
    screens: [
      [
        'screen-lineup-single.webp',
        'RushB app: B site smoke lineup with throw type and screenshot breakdown',
      ],
      [
        'screen-nade-filters.webp',
        'RushB app: nade filters for retakes, insta smokes and one-way smokes',
      ],
      [
        'screen-nades-single.webp',
        'RushB app: single grenade lineups on the Mirage radar',
      ],
    ],
    faq: [
      [
        'What is the command for infinite nades in CS2?',
        '<p>Type <code>sv_cheats 1</code>, then <code>sv_infinite_ammo 1</code>. Add <code>ammo_grenade_limit_total 5</code> to carry every grenade type at once. It works on your own server or in an offline match.</p>',
      ],
      [
        'How do I rethrow my last grenade?',
        '<p>Use <code>sv_rethrow_last_grenade</code>. Bind it to a key — <code>bind n "sv_rethrow_last_grenade"</code> — and the game throws the same grenade again from the same spot, even while you watch from somewhere else.</p>',
      ],
      [
        'How do I clear smokes instantly?',
        '<p>With <code>sv_cheats 1</code> on, <code>ent_fire smokegrenade_projectile kill</code> removes every smoke on the map. <code>ent_remove_all inferno</code> removes molotov fire.</p>',
      ],
      [
        'How do I see where my grenade will land?',
        '<p>Turn on the grenade camera: <code>sv_grenade_trajectory_prac_pipreview 1</code>, or the Grenade Camera switch in Play → Practice. A small window shows the landing spot while you aim.</p>',
      ],
      [
        'Can I use practice commands in Premier or on FACEIT?',
        '<p>No. They need <code>sv_cheats 1</code>, which only works on your own server or in an offline match.</p>',
      ],
      [
        'Do I need a jump-throw bind to practise lineups?',
        '<p>No. Since August 2024 binds that combine several movement or attack actions don’t work on Valve servers, and the jump-throw is reliable without one: jump and release the grenade at the same moment.</p>',
      ],
    ],
    bodyKey: 'practice',
  },
  {
    slug: 'guides/faceit-level-10/',
    nav: '',
    title: 'FACEIT Level 10 in CS2: Elo You Need & Season 10 | RushB',
    description:
      'FACEIT Level 10 starts at 2,001 Elo. See how many matches it takes at your win rate, how Season 10 placements work and which habits win more rounds.',
    crumb: 'FACEIT Level 10',
    crumbs: [['Guides', 'guides/']],
    h1: 'How to get <span class="accent">FACEIT Level 10</span>',
    lead: 'Level 10 starts at 2,001 Elo. Here is how far you are, how many matches it really takes, and the habits that raise the one number that moves Elo — your win rate.',
    published: '2026-11-26',
    updated: '2027-01-02',
    article: true,
    screens: [
      [
        'screen-ai-coach.webp',
        'RushB app: AI coach chat with example questions',
      ],
      [
        'screen-tactics-list.webp',
        'RushB app: tactics for Mirage filtered by buy, pistol, eco and force rounds',
      ],
      ['screen-duo.webp', 'RushB app: duo setups for A site, mid and B site'],
    ],
    faq: [
      [
        'How long does it take to get FACEIT Level 10 (lvl 10)?',
        '<p>From 1,200 Elo at a 55% win rate, about 321 matches; at 60%, about 161. At 52% it takes about 801 matches. Your win rate decides it.</p>',
      ],
      [
        'Can you get Level 10 solo?',
        '<p>Yes. Elo follows the team result, so a solo player climbs by winning more rounds with information and utility, not only by fragging. Queuing with a friend makes it easier to play set crossfires and executes.</p>',
      ],
      [
        'Did FACEIT Season 10 reset my level?',
        '<p>Not fully. Season 10 started on December 9, 2026 with a soft reset: higher Elo moved more, and 10 placement matches decide your starting point. Your level is hidden until you finish them.</p>',
      ],
      [
        'What Elo is FACEIT Level 10, and is it the highest level?',
        '<p>FACEIT Level 10 starts at 2,001 Elo and is the highest level. The top 1,000 players at Level 10 hold the Challenger rank.</p>',
      ],
    ],
    bodyKey: 'level10',
  },
  {
    slug: 'guides/cs2-training-plan/',
    nav: '',
    title: 'CS2 Training Plan: A 7-Day Practice Routine | RushB',
    description:
      'A 7-day CS2 training plan for 30–40 minutes a day: nades, tactics, aim and demo review, plus a 20-minute version and fixes for your weak spot.',
    crumb: 'Training plan',
    crumbs: [['Guides', 'guides/']],
    h1: 'A <span class="accent">CS2 training plan</span> for one week',
    lead: 'How to get better at CS2 without grinding aim all evening: a CS2 training routine that splits the week between nades, tactics, aim and your own mistakes, and changes with your weak spot.',
    published: '2027-01-02',
    updated: '2027-01-02',
    article: true,
    screens: [
      [
        'screen-nades-single.webp',
        'RushB app: single grenade lineups on the Mirage radar',
      ],
      [
        'screen-tactics-list.webp',
        'RushB app: tactics for Mirage filtered by buy, pistol, eco and force rounds',
      ],
      ['screen-duo.webp', 'RushB app: duo setups for A site, mid and B site'],
    ],
    faq: [
      [
        'How long should I train CS2 each day?',
        '<p>Our suggestion is 30–40 minutes before your matches, six days a week. If you only have 20, use the short version above: a small session you repeat is worth more than three hours once a week.</p>',
      ],
      [
        'What matters more, aim or nades?',
        '<p>You need both, but start with the one that loses you more rounds. If you lose even duels, add aim. If you die with nades unused or run onto a site with no smokes, add <a href="/lineups/">nades</a>.</p>',
      ],
      [
        'Where should a beginner start?',
        '<p>With one map. Learn three nades on it, warm up for 10 minutes before you play and leave tactics for the second week. Add a second map only when you know where to go on the first.</p>',
      ],
      [
        'Can I train alone?',
        '<p>Yes. Nades, aim, solo setups and demo review need nobody else. A friend helps with duo setups and with checking a flash from the other side.</p>',
      ],
      [
        'How do I know the plan is working?',
        '<p>The mistake you picked on Sunday shows up less often in the next demo, and you throw the new nades without stopping to think. Win rate follows more slowly, so compare it over several weeks.</p>',
      ],
    ],
    bodyKey: 'training-plan',
  },
  {
    slug: 'guides/cs2-demo-review/',
    nav: '',
    title: 'How to Review CS2 Demos: Watch and Find Mistakes | RushB',
    description:
      'How to watch CS2 demos from Valve and FACEIT matches, which commands to use and how to review a loss in 20–30 minutes and find what to fix.',
    crumb: 'Demo review',
    crumbs: [['Guides', 'guides/']],
    h1: 'How to <span class="accent">review a CS2 demo</span>',
    lead: 'How to watch CS2 demos and get something out of them: open the file, go through your deaths in 20–30 minutes and leave with one thing to fix this week.',
    published: '2027-01-02',
    updated: '2027-01-02',
    article: true,
    screens: [
      [
        'screen-ai-coach.webp',
        'RushB app: AI coach chat with example questions',
      ],
      [
        'screen-lineup-single.webp',
        'RushB app: B site smoke lineup with throw type and screenshot breakdown',
      ],
      [
        'screen-solo.webp',
        'RushB app: solo play setups for A site, mid and B site',
      ],
    ],
    faq: [
      [
        'How do I download a CS2 demo?',
        '<p>For Valve matches, open Watch → Your Matches in the main menu, select the match and press Download. For FACEIT, open the match room and press Watch Demo, then unpack the file into the <code>game/csgo</code> folder.</p>',
      ],
      [
        'Why won’t my demo open, or why is it unavailable?',
        '<p>A Valve match may have dropped off the list, which holds only the last few. A FACEIT demo is available for 30 days. If you have the file, check that it is unpacked, that it is in the <code>csgo</code> folder and that the name after <code>playdemo</code> is exact.</p>',
      ],
      [
        'How many demos should I watch a week?',
        '<p>One reviewed properly is enough to start with. If you have more time, add a second lost match, but keep working on the same mistake.</p>',
      ],
      [
        'Does the RushB AI coach watch demos?',
        '<p>No. It doesn’t watch matches or read demo files. Describe the round in words: map, side, score, buy, teammates, what you knew and what you did. It answers based on that description.</p>',
      ],
      [
        'Is it better to review a win or a loss?',
        '<p>A loss with a close score. In a win, mistakes are easy to miss because the round still worked out. In a heavy defeat there is too much going on at once.</p>',
      ],
    ],
    bodyKey: 'demo-review',
  },
] satisfies ContentPage[];
