import { chromium } from '@playwright/test';
import { readFile, mkdir } from 'node:fs/promises';

const baseline = JSON.parse(
  await readFile(
    new URL('../fixtures/baseline-manifest.json', import.meta.url),
    'utf8',
  ),
);
const directory = new URL('../../artifacts/page-catalog/', import.meta.url);
await mkdir(directory, { recursive: true });
const browser = await chromium.launch();
try {
  for (const [version, origin] of [
    ['before', process.env.BASELINE_URL ?? 'http://127.0.0.1:8080'],
    ['after', process.env.PREVIEW_URL ?? 'http://127.0.0.1:4321'],
  ]) {
    for (const width of [390, 1440]) {
      const context = await browser.newContext({
        viewport: { width, height: 1000 },
        reducedMotion: 'reduce',
      });
      await context.route('https://formspree.io/**', (route) => route.abort());
      await context.route('https://cdn.cssensei.com/**', (route) =>
        route.abort(),
      );
      const page = await context.newPage();
      for (const entry of baseline.pages) {
        const route =
          entry.path === '/download/' ? '/download/?stay=1' : entry.path;
        await page.goto(`${origin}${route}`, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += 800) {
            window.scrollTo(0, y);
            await new Promise(requestAnimationFrame);
          }
          window.scrollTo(0, 0);
        });
        const slug =
          entry.path === '/'
            ? 'home'
            : entry.path.replaceAll('/', '-').replace(/^-|-$/g, '');
        await page.screenshot({
          path: new URL(`${version}-${slug}-${width}.jpg`, directory).pathname,
          fullPage: true,
          type: 'jpeg',
          quality: 80,
        });
      }
      console.log(
        `Captured ${baseline.pages.length} ${version} pages at ${width}px`,
      );
      await context.close();
    }
  }
} finally {
  await browser.close();
}
