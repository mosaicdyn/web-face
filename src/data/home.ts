import type { Locale } from '../i18n/config';
import { getInterfaceCopy } from '../i18n/interface';

export const features = [
  {
    image: '/assets/img/feature-nades.webp',
    width: 570,
    height: 538,
    displayWidth: 285,
  },
  {
    image: '/assets/img/feature-tactics.webp',
    width: 460,
    height: 434,
    displayWidth: 230,
  },
  {
    image: '/assets/img/feature-setups.webp',
    width: 460,
    height: 434,
    displayWidth: 230,
  },
  {
    image: '/assets/img/feature-ai.webp',
    width: 460,
    height: 434,
    displayWidth: 230,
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
