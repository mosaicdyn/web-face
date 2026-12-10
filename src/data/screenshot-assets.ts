export const heroScreenFiles = [
  'screen-nades-single.webp',
  'screen-tactics-list.webp',
  'screen-ai-coach.webp',
] as const;
export type HeroScreenshotFile = (typeof heroScreenFiles)[number];
export type Screen = readonly [file: string, alt: string];
export function screenshotUrl(file: string): string {
  if (!/^screen-[a-z-]+\.webp$/.test(file))
    throw new Error(`Invalid screenshot: ${file}`);
  return `/assets/img/${file}`;
}
