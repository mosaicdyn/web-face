import type { BodyKey } from '../data/pages/types';
import type Lineups from './features/Lineups.astro';
export type BodyCatalog = Record<
  Exclude<BodyKey, 'map' | 'map-tactics' | 'faq'>,
  typeof Lineups
>;
