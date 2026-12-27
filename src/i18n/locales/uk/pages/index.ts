import type { ContentPage } from '../../../../data/pages/types';
import { translatedFeatures } from './features';
import { translatedGuides } from './guides';
import { translatedMaps } from './maps';
import { translatedSetupMaps } from './setup-maps';
import { translatedTacticMaps } from './tactic-maps';
import { translatedTools } from './tools';
import { translatedUpdates } from './updates';

/** Stable page IDs and source facts are validated by the shared catalog registry. */
export const translatedPages: ContentPage[] = [
  ...translatedFeatures,
  ...translatedMaps,
  ...translatedTacticMaps,
  ...translatedSetupMaps,
  ...translatedGuides,
  ...translatedTools,
  ...translatedUpdates,
];
