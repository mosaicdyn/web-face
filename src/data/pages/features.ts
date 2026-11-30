import type { ContentPage } from './types';

export const featuresPages = [
  {
    slug: 'lineups/',
    nav: 'Nades',
    title: 'CS2 Nades: Smoke, Flash, HE & Molotov Lineups | RushB',
    description:
      '2000+ CS2 nades in one app: smoke, flash, HE and molotov lineups for every competitive map, with position, aim point, throw type and video.',
    crumb: 'Nades',
    h1: 'CS2 <span class="accent">nades</span> &amp; lineups for every map',
    lead: 'Smokes, flashes, HE grenades and molotovs — find a throw by map, grenade type and side, see exactly where to stand and aim, and land it in your next match.',
    stats: [
      ['2000<span class="accent">+</span>', 'lineups'],
      ['4', 'grenade types'],
      ['T&nbsp;/&nbsp;CT', 'both sides'],
    ],
    screens: [
      [
        'screen-nades-single.webp',
        'RushB app: single grenade lineups on the Mirage radar',
      ],
      [
        'screen-nades-combo.webp',
        'RushB app: combo grenades on the Mirage radar',
      ],
      [
        'screen-lineup-single.webp',
        'RushB app: B site smoke lineup with throw type and screenshot breakdown',
      ],
    ],
    faq: [
      [
        'What is a lineup in CS2?',
        '<p>A lineup is a fixed position and aim point that lands a grenade on the same spot every time. Learning a few lineups per map lets you smoke, flash or molotov a position without guessing.</p>',
      ],
      [
        'How many lineups are in RushB?',
        '<p>More than 2000 smoke, flash, HE and molotov lineups for the competitive maps — single nades, combos and multi-throw variations from one spot.</p>',
      ],
      [
        'What is the difference between single and combo nades?',
        '<p>A single nade is one lineup: one grenade with its position, aim point, throw type, screenshots and video. A combo is a set of grenades that work together for one play — for example two smokes, a flash and an HE for a site take — so you see every nade of the play in one place.</p>',
      ],
      [
        'Do I need a jump-throw bind?',
        '<p>No. Since August 2024 Valve blocks binds that combine several movement or attack actions on its servers, and the jump-throw is reliable without a bind. Jump and release the grenade at the same moment.</p>',
      ],
      [
        'Is RushB free?',
        '<p>RushB is free to download on the <a href="https://apps.apple.com/app/id6738445061">App Store</a> and <a href="https://play.google.com/store/apps/details?id=guide.pro.rush.b">Google Play</a>. Some lineups and features are part of the RushB Pro subscription.</p>',
      ],
    ],
    bodyKey: 'lineups',
  },
  {
    slug: 'lineups/smokes/',
    nav: 'Nades',
    title: 'CS2 Smoke Lineups for Every Map | RushB',
    description:
      'Learn CS2 smoke lineups: execute smokes, one-ways, instant and retake smokes for every competitive map, with position, aim point and video guide.',
    crumb: 'Smokes',
    crumbs: [['Nades', 'lineups/']],
    h1: 'CS2 <span class="accent">smoke</span> lineups',
    lead: 'Execute smokes, one-ways, instant smokes and retake smokes for the competitive maps — with the exact position, aim point and throw type.',
    screens: [
      [
        'screen-nade-filters.webp',
        'RushB app: nade filters for retakes, insta smokes and one-way smokes',
      ],
      [
        'screen-nades-single.webp',
        'RushB app: single grenade lineups on the Mirage radar',
      ],
      [
        'screen-lineup-single.webp',
        'RushB app: B site smoke lineup with throw type and screenshot breakdown',
      ],
    ],
    faq: [
      [
        'What is a one-way smoke?',
        '<p>A smoke placed so that you can see an enemy (often their legs or body) while they cannot see you through the cloud.</p>',
      ],
      [
        'Why doesn’t my smoke land in the same spot?',
        '<p>Your position, aim point or throw type is slightly off. Practise with <code>sv_rethrow_last_grenade</code> and the trajectory preview in an offline match.</p>',
      ],
      [
        'Can you shoot through smokes in CS2?',
        '<p>Bullets and HE grenades open a smoke for a moment, so a smoke is not a perfect wall. Combine it with flashes and timing.</p>',
      ],
    ],
    bodyKey: 'smokes',
  },
  {
    slug: 'lineups/flashes/',
    nav: 'Nades',
    title: 'CS2 Flash Lineups & Pop Flashes | RushB',
    description:
      'CS2 flash lineups for every competitive map: pop flashes, self flashes, team flashes and retake flashes, with position, aim point and video guide.',
    crumb: 'Flashes',
    crumbs: [['Nades', 'lineups/']],
    h1: 'CS2 <span class="accent">flash</span> lineups',
    lead: 'Pop flashes, self flashes and team flashes that blind the enemy, not your teammates — with the position, aim point and throw type for each one.',
    screens: [
      [
        'screen-nades-single.webp',
        'RushB app: single grenade lineups on the Mirage radar',
      ],
      [
        'screen-lineup-combo.webp',
        'RushB app: combo page with the smokes and flash of a B site play',
      ],
      [
        'screen-nades-combo.webp',
        'RushB app: combo grenades on the Mirage radar',
      ],
    ],
    faq: [
      [
        'What is a pop flash?',
        '<p>A flash thrown over or around a wall so it explodes as soon as it appears on the enemy’s screen, leaving no time to turn away.</p>',
      ],
      [
        'How do I avoid flashing my teammates?',
        '<p>Call the flash before throwing it, use lineups that pop behind your teammates and agree on who flashes for whom.</p>',
      ],
    ],
    bodyKey: 'flashes',
  },
  {
    slug: 'lineups/he-grenades/',
    nav: 'Nades',
    title: 'CS2 HE Grenade Lineups | RushB',
    description:
      'CS2 HE grenade lineups: stack damage on defender positions, finish low players and stop rushes. Position, aim point and video for every throw.',
    crumb: 'HE grenades',
    crumbs: [['Nades', 'lineups/']],
    h1: 'CS2 <span class="accent">HE grenade</span> lineups',
    lead: 'Damage stacked defenders, finish low players and open a smoke for a moment — HE lineups for the competitive maps.',
    screens: [
      [
        'screen-nades-combo.webp',
        'RushB app: combo grenades on the Mirage radar',
      ],
      [
        'screen-nades-single.webp',
        'RushB app: single grenade lineups on the Mirage radar',
      ],
      [
        'screen-lineup-combo.webp',
        'RushB app: combo page with the smokes and flash of a B site play',
      ],
    ],
    faq: [
      [
        'Is an HE grenade worth buying?',
        '<p>Yes, when it has a target: common defender positions, low players after a trade or a narrow chokepoint during a rush.</p>',
      ],
      [
        'Does an HE grenade clear a smoke?',
        '<p>The explosion opens a hole in a smoke for a short time. Use it to catch players crossing behind the smoke.</p>',
      ],
    ],
    bodyKey: 'he-grenades',
  },
  {
    slug: 'lineups/molotovs/',
    nav: 'Nades',
    title: 'CS2 Molotov & Incendiary Lineups | RushB',
    description:
      'CS2 molotov and incendiary lineups: clear corners, stop pushes and deny the defuse with post-plant molotovs. Position, aim point and video for each throw.',
    crumb: 'Molotovs',
    crumbs: [['Nades', 'lineups/']],
    h1: 'CS2 <span class="accent">molotov</span> lineups',
    lead: 'Clear close corners, stop pushes and delay the defuse — molotov and incendiary lineups for the competitive maps.',
    screens: [
      [
        'screen-nades-single.webp',
        'RushB app: single grenade lineups on the Mirage radar',
      ],
      [
        'screen-lineup-single.webp',
        'RushB app: B site smoke lineup with throw type and screenshot breakdown',
      ],
      [
        'screen-nades-combo.webp',
        'RushB app: combo grenades on the Mirage radar',
      ],
    ],
    faq: [
      [
        'What is the difference between a molotov and an incendiary?',
        '<p>Terrorists buy the molotov and CTs buy the incendiary grenade. Both cover an area in fire for a few seconds.</p>',
      ],
      [
        'Can a smoke put out a molotov?',
        '<p>Yes. A smoke grenade extinguishes the fire, so a post-plant molotov can be countered with a smoke on the bomb.</p>',
      ],
    ],
    bodyKey: 'molotovs',
  },
  {
    slug: 'tactics/',
    nav: 'Tactics',
    title: 'CS2 Tactics & Executes for Every Map | RushB',
    description:
      '100+ CS2 tactics in one app: site takes, fakes, executes and retakes for buy, pistol, eco and force rounds, with roles and video breakdowns for each map.',
    crumb: 'Tactics',
    h1: 'CS2 <span class="accent">tactics</span> for every round',
    lead: 'Site takes, fakes, executes and retakes for every competitive map — with the round type, the role of each player and the utility they throw.',
    stats: [
      ['100<span class="accent">+</span>', 'tactics'],
      ['Buy · Pistol · Eco · Force', 'round types'],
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
      [
        'screen-solo-page.webp',
        'RushB app: 200 IQ Pistol setup with description and video',
      ],
    ],
    faq: [
      [
        'How many tactics are in RushB?',
        '<p>More than 100 tactics for the competitive maps, from standard executes to strategies used by professional teams.</p>',
      ],
      [
        'Do the tactics work in solo queue?',
        '<p>Tactics work best with players who know the plan. In solo queue, use the simpler ones or share the call in voice chat; for two or three players, use the duo and triple setups.</p>',
      ],
      [
        'Are there tactics for eco and pistol rounds?',
        '<p>Yes. Tactics are filtered by buy, pistol, eco and force rounds.</p>',
      ],
    ],
    bodyKey: 'tactics',
  },
  {
    slug: 'setups/',
    nav: 'Setups',
    title: 'CS2 Solo & Duo Setups: Anchors and Crossfires | RushB',
    description:
      '200+ CS2 setups for solo players, duos and trios: anchor positions, crossfires and coordinated utility for FACEIT and Premier on every competitive map.',
    crumb: 'Setups',
    h1: 'CS2 <span class="accent">solo &amp; duo</span> setups',
    lead: 'Playing alone or with one friend? Anchor positions, crossfires and coordinated utility made for real FACEIT and Premier matches.',
    stats: [
      ['200<span class="accent">+</span>', 'setups'],
      ['Solo · Duo · Trio', 'for every stack'],
    ],
    screens: [
      [
        'screen-solo.webp',
        'RushB app: solo play setups for A site, mid and B site',
      ],
      ['screen-duo.webp', 'RushB app: duo setups for A site, mid and B site'],
      [
        'screen-solo-page.webp',
        'RushB app: 200 IQ Pistol setup with description and video',
      ],
    ],
    faq: [
      [
        'How many setups are in RushB?',
        '<p>More than 200 solo, duo and triple setups across the competitive maps.</p>',
      ],
      [
        'What is a duo setup?',
        '<p>A plan for two players: positions that create a crossfire, the grenades each of you throws and what to do after the first kill or death.</p>',
      ],
      [
        'Do setups work on FACEIT?',
        '<p>Yes. Setups are made for real matches in FACEIT and Premier, where most players queue alone or with one or two friends.</p>',
      ],
    ],
    bodyKey: 'setups',
  },
  {
    slug: 'ai-coach/',
    nav: 'AI Coach',
    title: 'CS2 AI Coach: Ask About Any Tactic | RushB',
    description:
      'Ask the RushB AI coach anything about CS2: tactics, setups, settings, demos and how to climb to FACEIT level 10. Personal advice for your level and role.',
    crumb: 'AI Coach',
    h1: 'Your <span class="accent">AI coach</span> for CS2',
    lead: 'Ask anything about CS2 and your game — tactics, decisions, settings, demos — and get advice for your level and role.',
    screens: [
      [
        'screen-ai-coach.webp',
        'RushB app: AI coach chat with example questions',
      ],
    ],
    faq: [
      [
        'What can I ask the RushB AI coach?',
        '<p>Anything about CS2: tactics, positions, utility, settings, demos, your mistakes and how to climb on FACEIT or in Premier.</p>',
      ],
      [
        'Does the AI coach watch my matches?',
        '<p>No. You describe the situation or your problem in the chat, and the coach answers based on that.</p>',
      ],
      [
        'Is the AI coach free?',
        '<p>The app is free to download. Access to some features, including parts of the AI coach, may require RushB Pro.</p>',
      ],
    ],
    bodyKey: 'ai-coach',
  },
  {
    slug: 'faq/',
    nav: '',
    title: 'RushB FAQ: Subscription, Features, Support',
    description:
      'Answers about RushB: what the app includes, whether it is free, supported devices, how to cancel a subscription and how to contact support.',
    crumb: 'FAQ',
    h1: 'Questions &amp; <span class="accent">answers</span>',
    lead: 'Everything about RushB: what’s inside, subscriptions, devices and support. Can’t find your answer? Write to support@therushb.com.',
    screens: [
      [
        'screen-nades-single.webp',
        'RushB app: single grenade lineups on the Mirage radar',
      ],
      [
        'screen-tactics-list.webp',
        'RushB app: tactics for Mirage filtered by buy, pistol, eco and force rounds',
      ],
      [
        'screen-ai-coach.webp',
        'RushB app: AI coach chat with example questions',
      ],
    ],
    faq: [
      [
        'What is RushB?',
        '<p>RushB is a CS2 companion app: 2000+ single and combo grenade lineups, 100+ tactics, 200+ solo and duo setups, binds and console commands, and an AI coach — in one app for iPhone and Android.</p>',
      ],
      [
        'Is RushB free?',
        '<p>Yes, RushB is free to download. Some content and features are part of the RushB Pro subscription, which you can buy in the app.</p>',
      ],
      [
        'Which devices does RushB work on?',
        '<p>iPhone (<a href="https://apps.apple.com/app/id6738445061">App Store</a>) and Android (<a href="https://play.google.com/store/apps/details?id=guide.pro.rush.b">Google Play</a>). A web app is coming soon.</p>',
      ],
      [
        'Can I buy RushB Pro on the website?',
        '<p>Not yet. Subscriptions are bought and managed inside the app through the App Store or Google Play.</p>',
      ],
      [
        'How do I cancel my subscription?',
        '<p><strong>iPhone:</strong> Settings → your name → Subscriptions → RushB → Cancel Subscription.</p><p><strong>Android:</strong> Google Play → your profile → Payments &amp; subscriptions → Subscriptions → RushB → Cancel.</p><p>Deleting the app does not cancel a subscription.</p>',
      ],
      [
        'Is RushB a cheat? Can I get banned for using it?',
        '<p>No. RushB is a guide: it does not run alongside the game and does not change game files. You learn the lineups and tactics in the app and use them yourself.</p>',
      ],
      [
        'Is RushB affiliated with Valve or FACEIT?',
        '<p>No. RushB is an independent project and is not affiliated with Valve, FACEIT or other game publishers.</p>',
      ],
      [
        'How old do I need to be to use RushB?',
        '<p>You must be at least 13 years old, as stated in our <a href="/terms.html">Terms of Use</a>.</p>',
      ],
      [
        'How do I contact support?',
        '<p>Email <a href="mailto:support@therushb.com">support@therushb.com</a> or use the <a href="/#contact">contact form</a>.</p>',
      ],
    ],
    faq_title: 'Frequently asked questions',
    bodyKey: 'faq',
  },
  {
    slug: 'about/',
    nav: '',
    title: 'About RushB – CS2 Guide App',
    description:
      'RushB is an independent CS2 guide app by Mosaic Dynamics LTD: lineups, tactics, setups, binds and an AI coach that help players climb to FACEIT level 10.',
    crumb: 'About',
    h1: 'About <span class="accent">RushB</span>',
    lead: 'An independent CS2 companion app that puts lineups, tactics, setups, binds and an AI coach in one place.',
    screens: [
      [
        'screen-nades-single.webp',
        'RushB app: single grenade lineups on the Mirage radar',
      ],
      [
        'screen-tactics-list.webp',
        'RushB app: tactics for Mirage filtered by buy, pistol, eco and force rounds',
      ],
      [
        'screen-ai-coach.webp',
        'RushB app: AI coach chat with example questions',
      ],
    ],
    bodyKey: 'about',
  },
] satisfies ContentPage[];
