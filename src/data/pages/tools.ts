import type { ContentPage } from './types';

export const toolsPages = [
  {
    slug: 'tools/faceit-elo-calculator/',
    nav: '',
    title: 'FACEIT Elo Calculator: Matches to Level 10 | RushB',
    description:
      'Free FACEIT Elo calculator for CS2: enter your Elo and win rate to see your level, the Elo to the next level and how many matches it takes to reach Level 10.',
    crumb: 'FACEIT Elo calculator',
    h1: 'FACEIT <span class="accent">Elo calculator</span>',
    lead: 'Enter your Elo and win rate to see your level, the Elo to the next one and about how many matches it takes to reach any level — up to Level 10.',
    updated: '2026-11-26',
    faq: [
      [
        'What Elo is FACEIT Level 10?',
        '<p>Level 10 starts at 2,001 Elo and has no upper limit. Level 9 is 1,751–2,000 Elo.</p>',
      ],
      [
        'How much Elo do you get per win on FACEIT?',
        '<p>About 25 in a match between evenly rated teams. You get more for beating a stronger team and less for beating a weaker one, and the same goes for losses in reverse.</p>',
      ],
      [
        'How many matches does it take to reach Level 10?',
        '<p>It depends on your win rate. From 1,200 Elo you need 801 Elo: about 321 matches at a 55% win rate, or about 161 at 60%. Use the calculator above with your own numbers.</p>',
      ],
      [
        'Does K/D affect FACEIT Elo?',
        '<p>Only a little. The match result decides most of it; for Levels 1–9 FACEIT adds a small amount for individual impact.</p>',
      ],
      [
        'What Elo do new FACEIT players start with?',
        '<p>If you have Prime and enough Premier wins, FACEIT converts your latest Premier rating into Elo. Otherwise you start at 1,000 Elo.</p>',
      ],
    ],
    bodyKey: 'calculator',
  },
] satisfies ContentPage[];
