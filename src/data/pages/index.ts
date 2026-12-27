import { featuresPages } from './features';
import { guidesPages } from './guides';
import { mapsPages } from './maps';
import { setupMapPages } from './setup-maps';
import { tacticMapPages } from './tactic-maps';
import { toolsPages } from './tools';
import { updatesPages } from './updates';
import { validatePages } from '../../lib/content/validation';
import type { ContentPage } from './types';

export type { BodyKey, ContentPage } from './types';

export const pages: ContentPage[] = [
  ...featuresPages,
  ...mapsPages,
  ...tacticMapPages,
  ...setupMapPages,
  ...guidesPages,
  ...toolsPages,
  ...updatesPages,
];

validatePages(pages);
