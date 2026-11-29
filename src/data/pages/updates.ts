import type { ContentPage } from './types';
import { updates } from '../updates';
import { niceDate } from '../../lib/content/updates';

const latest = updates[0]!;
const escapeHtml = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#x27;');

export const updatesPages = [
  {
    slug: 'updates/',
    nav: 'Updates',
    title: 'CS2 Updates & Patch Notes: The Last 50 Updates | RushB',
    description:
      'Every recent Counter-Strike 2 update in plain words: map, grenade and gameplay changes, what they mean for your game, and links to Valve’s official patch notes.',
    crumb: 'CS2 updates',
    h1: 'CS2 <span class="accent">updates</span> &amp; patch notes',
    lead: 'The last 50 Counter-Strike 2 updates from Valve in plain words — what changed and what it means for your game. Newest first, each with a link to the official notes.',
    updated: '2026-11-26',
    stats: [
      [String(updates.length), 'latest updates'],
      [
        String(
          updates.filter((update) => update.tags.includes('Grenades')).length,
        ),
        'touch grenades',
      ],
      [
        String(updates.filter((update) => update.tags.includes('Maps')).length),
        'change maps',
      ],
    ],
    screens: [
      [
        'screen-nades-single.webp',
        'RushB app: single grenade lineups on the Mirage radar',
      ],
      [
        'screen-lineup-single.webp',
        'RushB app: smoke lineup with throw type and screenshot breakdown',
      ],
      [
        'screen-tactics-list.webp',
        'RushB app: tactics for Mirage filtered by buy, pistol, eco and force rounds',
      ],
    ],
    faq: [
      [
        'When was the last CS2 update?',
        `<p>The latest update on this page is from ${niceDate(latest.date)}: ${escapeHtml(latest.title[0]!.toLowerCase() + latest.title.slice(1))}. We add new updates at the top of this page.</p>`,
      ],
      [
        'Which maps are in the CS2 Active Duty pool?',
        '<p>Since Premier Season Five began on July 8, 2026: Ancient, Anubis, Cache, Dust II, Inferno, Mirage and Nuke. Cache came in and Overpass went out with that update.</p>',
      ],
      [
        'Can a CS2 update break my grenade lineups?',
        '<p>Yes. Clipping changes, new geometry or a change in player height can move where a grenade lands. In 2026 Valve warned that lineups thrown from slopes may have changed with the new animation system, and Cache’s grenade clipping changed several times. Re-test a lineup in practice after a big map update.</p>',
      ],
      [
        'Where can I read the official CS2 patch notes?',
        '<p>Valve posts every update on the Counter-Strike 2 news page on Steam. Each entry on this page links to its official post.</p>',
      ],
    ],
    bodyKey: 'updates',
  },
] satisfies ContentPage[];
