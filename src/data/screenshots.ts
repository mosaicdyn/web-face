import type { Locale } from '../i18n/routes';

export type Screen = readonly [file: string, alt: string];

export const heroScreens: Screen[] = [
  [
    'screen-nades-single.webp',
    'RushB app: single grenade lineups on the Mirage radar',
  ],
  [
    'screen-tactics-list.webp',
    'RushB app: tactics for Mirage filtered by buy, pistol, eco and force rounds',
  ],
  ['screen-ai-coach.webp', 'RushB app: AI coach chat with example questions'],
];

export function screenshotUrl(file: string): string {
  if (!/^screen-[a-z-]+\.webp$/.test(file))
    throw new Error(`Invalid screenshot: ${file}`);
  return `/assets/img/${file}`;
}

const polishHeroAlts = [
  'Aplikacja RushB: pojedyncze rzuty granatów na radarze Mirage; interfejs po angielsku',
  'Aplikacja RushB: taktyki na Mirage z filtrami rund buy, pistol, eco i force; interfejs po angielsku',
  'Aplikacja RushB: czat z trenerem AI i przykładowymi pytaniami; interfejs po angielsku',
];
if (
  polishHeroAlts.length !== heroScreens.length ||
  polishHeroAlts.some((alt) => !alt.trim())
) {
  throw new Error(
    'Polish hero screenshots need complete translated alternative text',
  );
}
const heroCatalogs: Record<Locale, Screen[]> = {
  en: heroScreens,
  pl: heroScreens.map(
    ([file], index) => [file, polishHeroAlts[index]!] as const,
  ),
};
export function getHeroScreens(locale: Locale = 'en'): Screen[] {
  return heroCatalogs[locale];
}
