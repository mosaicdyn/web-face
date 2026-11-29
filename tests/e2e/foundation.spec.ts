import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import baseline from '../fixtures/baseline-manifest.json' with { type: 'json' };

test.beforeEach(async ({ context }) => {
  await context.route('https://formspree.io/**', (route) => route.abort());
  await context.route('https://cdn.cssensei.com/**', (route) => route.abort());
});

test('every baseline route serves real static content and no broken local images', async ({
  page,
}) => {
  test.setTimeout(90_000);
  for (const entry of baseline.pages) {
    const response = await page.goto(
      entry.path === '/download/' ? '/download/?stay=1' : entry.path,
    );
    expect(response?.status(), entry.path).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main')).toHaveCount(1);
    await page.locator('img').evaluateAll((images) => {
      for (const image of images)
        if (image instanceof HTMLImageElement) image.loading = 'eager';
    });
    await expect
      .poll(() =>
        page.evaluate(() =>
          Array.from(document.images)
            .filter((image) => !image.complete || !image.naturalWidth)
            .map((image) => image.src),
        ),
      )
      .toEqual([]);
  }
  const response = await page.goto('/this-page-does-not-exist/');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'Wrong site',
  );
});

for (const route of [
  '/',
  '/lineups/mirage/',
  '/guides/cs2-practice-commands/',
  '/tools/faceit-elo-calculator/',
  '/contact-us.html',
  '/privacy.html',
  '/updates/',
]) {
  test(`responsive meaningful content stays in viewport: ${route}`, async ({
    page,
  }) => {
    for (const width of [
      320, 375, 390, 768, 900, 901, 1024, 1100, 1101, 1280, 1440, 1920,
    ]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      await expect
        .poll(() =>
          page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
        )
        .toBe(true);
      const bounds = await page.locator('h1').boundingBox();
      expect(bounds?.x).toBeGreaterThanOrEqual(-1);
      expect((bounds?.x ?? 0) + (bounds?.width ?? 0)).toBeLessThanOrEqual(
        width + 1,
      );
    }
  });
}

for (const route of [
  '/',
  '/lineups/mirage/',
  '/tools/faceit-elo-calculator/',
  '/contact-us.html',
  '/privacyas.html',
]) {
  test(`accessibility has no serious or critical findings: ${route}`, async ({
    page,
  }) => {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    if (route === '/lineups/mirage/') {
      const technique = page.locator('.lineup__technique').first();
      await expect(technique).toHaveCSS('font-size', '14px');
      await expect(technique).toHaveCSS('color', 'rgba(255, 255, 255, 0.7)');
    }
    const result = await new AxeBuilder({ page }).analyze();
    const serious = result.violations.filter((violation) =>
      ['critical', 'serious'].includes(violation.impact ?? ''),
    );
    expect(
      serious.map((violation) => ({
        id: violation.id,
        description: violation.description,
        nodes: violation.nodes.map((node) => ({
          target: node.target,
          details: node.failureSummary,
        })),
      })),
    ).toEqual([]);
  });
}

test('core content and navigation remain usable when enhancement scripts fail', async ({
  browser,
}) => {
  const context = await browser.newContext({
    baseURL: 'http://127.0.0.1:4322',
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  });
  await context.route('**/*.js', (route) => route.abort());
  await context.route('https://formspree.io/**', (route) => route.abort());
  const page = await context.newPage();
  await page.goto('/');
  await page.getByRole('button', { name: 'Main menu', exact: true }).click();
  await expect(page.locator('#site-nav-fallback')).toBeVisible();
  await expect(page.locator('.card').first()).toBeVisible();
  expect(
    await page
      .locator('.card')
      .first()
      .evaluate((element) => getComputedStyle(element).opacity),
  ).toBe('1');
  await expect(
    page.getByRole('button', { name: 'Send Message', exact: true }),
  ).toBeEnabled();
  await context.close();
});

test('FAQ and keyboard skip link use native semantics', async ({
  page,
  browserName,
}) => {
  await page.goto('/faq/');
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(
    page.getByRole('link', { name: 'Skip to content' }),
  ).toBeFocused();
  await page.keyboard.press('Enter');
  expect(await page.evaluate(() => location.hash)).toBe('#main');
  const question = page.locator('.faq-item summary').nth(1);
  await question.click();
  await expect(page.locator('.faq-item').nth(1)).toHaveAttribute('open', '');
});

test('short landscape and zoom-equivalent reflow keep controls usable', async ({
  page,
}) => {
  await page.setViewportSize({ width: 844, height: 390 });
  await page.goto('/');
  await page.locator('.burger').click();
  await page
    .locator('#site-nav')
    .getByRole('link', { name: 'Contact', exact: true })
    .click();
  await expect(page.locator('.burger')).toHaveAttribute(
    'aria-expanded',
    'false',
  );
  await expect(page.locator('[data-contact-form]')).toBeVisible();
  await page.goto('/lineups/mirage/');
  await page.locator('[data-video]').first().click();
  const modal = page.locator('#lineup-video');
  await expect(modal).toBeVisible();
  const bounds = await modal.boundingBox();
  expect(bounds?.y).toBeGreaterThanOrEqual(0);
  expect((bounds?.y ?? 0) + (bounds?.height ?? 0)).toBeLessThanOrEqual(391);
  await page.getByRole('button', { name: 'Close video' }).press('Escape');
  await expect(modal).not.toBeVisible();
  // 1280 physical pixels at 200% browser zoom gives a 640 CSS-pixel reflow width.
  await page.setViewportSize({ width: 640, height: 450 });
  await page.goto('/tools/faceit-elo-calculator/');
  await expect(page.locator('[name="elo"]')).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBe(true);
});
