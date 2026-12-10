import type { ContentPage } from '../../data/pages/types';
import { validatePages } from '../../lib/content/validation';
import { polishFeaturesPages } from './features';
import { polishGuidesPages } from './guides';
import { polishMapsPages } from './maps';
import { polishToolsPages } from './tools';
import { polishUpdatesPages } from './updates';

/** Stable source slugs identify pages; the locale route registry chooses their public URLs. */
export const polishPages: ContentPage[] = [
  ...polishFeaturesPages,
  ...polishMapsPages,
  ...polishGuidesPages,
  ...polishToolsPages,
  ...polishUpdatesPages,
];

validatePages(polishPages);
