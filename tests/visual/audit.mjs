import { chromium } from '@playwright/test';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const directory = new URL('../../artifacts/visual-audit/', import.meta.url);
await mkdir(directory, { recursive: true });
const browser = await chromium.launch();
const targets = [
  ['home', '/'],
  ['map', '/lineups/mirage/'],
  ['guide', '/guides/cs2-practice-commands/'],
  ['calculator', '/tools/faceit-elo-calculator/'],
  ['contact', '/contact-us.html'],
  ['legal', '/privacy.html'],
  ['updates', '/updates/'],
  ['download', '/download/?stay=1'],
];
const origins = [
  ['before', process.env.BASELINE_URL ?? 'http://127.0.0.1:8080'],
  ['after', process.env.PREVIEW_URL ?? 'http://127.0.0.1:4321'],
];
const selectedVersion = process.env.AUDIT_VERSION;
const previous = selectedVersion
  ? JSON.parse(
      await readFile(new URL('metrics.json', directory), 'utf8'),
    ).results.filter((entry) => entry.version !== selectedVersion)
  : [];
const results = [...previous];
try {
  for (const [version, origin] of origins) {
    if (selectedVersion && version !== selectedVersion) continue;
    for (const width of [390, 1440]) {
      for (const [name, route] of targets) {
        const runs = [];
        for (let run = 0; run < 3; run++) {
          const context = await browser.newContext({
            viewport: { width, height: 1000 },
            reducedMotion: 'reduce',
            serviceWorkers: 'block',
          });
          await context.route('https://formspree.io/**', (r) => r.abort());
          await context.route('https://cdn.cssensei.com/**', (r) => r.abort());
          const page = await context.newPage();
          await page.addInitScript(() => {
            window.__audit = { lcp: 0, cls: 0 };
            new PerformanceObserver((list) => {
              for (const e of list.getEntries())
                window.__audit.lcp = e.startTime;
            }).observe({ type: 'largest-contentful-paint', buffered: true });
            new PerformanceObserver((list) => {
              for (const e of list.getEntries())
                if (!e.hadRecentInput) window.__audit.cls += e.value;
            }).observe({ type: 'layout-shift', buffered: true });
          });
          const failures = [];
          page.on('pageerror', (error) => failures.push(error.message));
          await page.goto(`${origin}${route}`, { waitUntil: 'networkidle' });
          await page.evaluate(() => document.fonts.ready);
          const metrics = await page.evaluate(() => ({
            ...window.__audit,
            domContentLoaded:
              performance.getEntriesByType('navigation')[0]
                .domContentLoadedEventEnd,
            load: performance.getEntriesByType('navigation')[0].loadEventEnd,
            requests: performance.getEntriesByType('resource').length,
            transferred: performance
              .getEntriesByType('resource')
              .reduce((total, e) => total + e.transferSize, 0),
            javascript: performance
              .getEntriesByType('resource')
              .filter((e) => e.initiatorType === 'script')
              .reduce((total, e) => total + e.encodedBodySize, 0),
            mediaRequests: performance
              .getEntriesByType('resource')
              .filter((e) => /\.(mp4|webm)(\?|$)/.test(e.name)).length,
            fontsLoaded:
              document.fonts.check('16px Manrope') &&
              document.fonts.check('16px "Archivo Black"'),
            overflow: document.documentElement.scrollWidth > innerWidth + 1,
          }));
          if (run === 0) {
            // Full-page evidence includes lazy images and final, readable motion states.
            await page.evaluate(async () => {
              for (let y = 0; y < document.body.scrollHeight; y += 800) {
                window.scrollTo(0, y);
                await new Promise(requestAnimationFrame);
              }
              window.scrollTo(0, 0);
            });
            await page.screenshot({
              path: new URL(`${version}-${name}-${width}.png`, directory)
                .pathname,
              fullPage: true,
            });
            await page.screenshot({
              path: new URL(
                `${version}-${name}-${width}-viewport.jpg`,
                directory,
              ).pathname,
              type: 'jpeg',
              quality: 85,
            });
          }
          runs.push({ ...metrics, errors: failures });
          await context.close();
        }
        const median = (key) =>
          runs.map((run) => run[key]).sort((a, b) => a - b)[1];
        results.push({
          version,
          name,
          route,
          width,
          runs,
          median: {
            lcp: median('lcp'),
            cls: median('cls'),
            domContentLoaded: median('domContentLoaded'),
            load: median('load'),
            requests: median('requests'),
            transferred: median('transferred'),
            javascript: median('javascript'),
          },
        });
        console.log(
          `${version} ${name} ${width}: LCP ${Math.round(median('lcp'))}ms, CLS ${median('cls').toFixed(3)}, JS ${median('javascript')} bytes`,
        );
      }
    }
  }
} finally {
  await browser.close();
}
await writeFile(
  new URL('metrics.json', directory),
  JSON.stringify(
    {
      profile:
        'Local Chromium, unthrottled loopback, cold context, reduced motion, 3 runs/median; not production CWV',
      results,
    },
    null,
    2,
  ) + '\n',
);
