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
