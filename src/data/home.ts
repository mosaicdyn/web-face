import type { Locale } from '../i18n/routes';
import { getInterfaceCopy } from '../i18n/interface';

export const features = [
  {
    image: '/assets/img/feature-nades.webp',
    width: 570,
    height: 538,
    displayWidth: 285,
    title: '<span class="accent">2000+</span> Nades',
    text: 'A large database of single and combo grenades on all maps. From the most standard to professional.',
  },
  {
    image: '/assets/img/feature-tactics.webp',
    width: 460,
    height: 434,
    displayWidth: 230,
    title: '<span class="accent">100+</span> Tactics',
    text: 'Collected tactics for players of different skill levels. Includes standard and professional.',
  },
  {
    image: '/assets/img/feature-setups.webp',
    width: 460,
    height: 434,
    displayWidth: 230,
    title: '<span class="accent">200+</span> Setups',
    text: 'Only playing in 2? No problem, duet sets open up more opportunities to improve your duet game.',
  },
  {
    image: '/assets/img/feature-ai.webp',
    width: 460,
    height: 434,
    displayWidth: 230,
    title: '<span class="accent">AI</span> CS Coach',
    text: "Get access to our AI coach, get more information that's just right for you, and be the first to know about new things!",
  },
] as const;

export const playerGroups = [
  [
    {
      name: 'nipl',
      elo: '4 312',
    },
    {
      name: 'notineki',
      elo: '4 212',
    },
    {
      name: 'leri511',
      elo: '4 126',
    },
    {
      name: '-tasman',
      elo: '4 091',
    },
    {
      name: 'jottAAA-',
      elo: '4 312',
    },
    {
      name: 'poiii-',
      elo: '4 633',
    },
    {
      name: 'adamb1',
      elo: '4 057',
    },
  ],
  [
    {
      name: 'awiioqe',
      elo: '4 312',
    },
    {
      name: 'kalyambys',
      elo: '3 858',
    },
    {
      name: 'str0ngl',
      elo: '4 163',
    },
    {
      name: 'FilipPaluch',
      elo: '4 637',
    },
    {
      name: 'yasxojysyma',
      elo: '4 002',
    },
    {
      name: '-t0mmyyy',
      elo: '3 478',
    },
    {
      name: 'nawwk',
      elo: '4 312',
    },
  ],
] as const;

/** Identity, artwork and counts remain shared; only authored presentation varies. */
export function getFeatures(locale: Locale = 'en') {
  const copy = getInterfaceCopy(locale).featureCopy;
  if (
    copy.length !== features.length ||
    copy.some((item) => !item.title.trim() || !item.text.trim())
  ) {
    throw new Error(`${locale}: incomplete homepage feature translations`);
  }
  return features.map((feature, index) => ({ ...feature, ...copy[index]! }));
}
