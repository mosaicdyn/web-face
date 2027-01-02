/** Authored content may contain the small, reviewed HTML fragments already used by the site. */
export const BODY_KEYS = [
  'lineups',
  'smokes',
  'flashes',
  'he-grenades',
  'molotovs',
  'map',
  'map-tactics',
  'map-setups',
  'tactics',
  'setups',
  'ai-coach',
  'binds',
  'guides',
  'practice',
  'level10',
  'training-plan',
  'demo-review',
  'calculator',
  'updates',
  'faq',
  'about',
] as const;
export type BodyKey = (typeof BODY_KEYS)[number];

export interface ContentPage {
  slug: string;
  nav: string;
  title: string;
  description: string;
  crumb: string;
  crumbs?: [string, string][];
  h1: string;
  lead: string;
  stats?: [string, string][];
  screens?: [string, string][];
  /** First publication date; set it when `updated` moves past the original date. */
  published?: string;
  updated?: string;
  article?: boolean;
  faq?: [string, string][];
  faq_title?: string;
  bodyKey: BodyKey;
}
