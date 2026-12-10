import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { publishedPaths } from '../../src/i18n/routing';

async function switchLanguage(
  page: Page,
  language: 'English' | 'Polski',
): Promise<void> {
  const picker = page.locator('.language-switch');
  await picker.locator('summary').click();
  await picker.getByRole('link', { name: language, exact: true }).click();
}

test.beforeEach(async ({ page }) => {
  await page.route('https://formspree.io/**', (route) =>
    route.abort('blockedbyclient'),
  );
  await page.route('https://cdn.cssensei.com/**', (route) =>
    route.abort('blockedbyclient'),
  );
});

test('every Polish route serves localized static content and complete assets', async ({
  page,
}) => {
  const bareLocale = await page.request.get('/pl', { maxRedirects: 0 });
  expect(bareLocale.status()).toBe(301);
  expect(bareLocale.headers().location).toBe('/pl/');
  for (const path of publishedPaths.filter((path) => path.startsWith('/pl/'))) {
    const response = await page.goto(
      `${path}${path === '/pl/download/' ? '?stay=1' : ''}`,
    );
    expect(response?.status(), path).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', 'pl');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('.language-switch')).toBeVisible();
    expect(
      await page
        .locator('img')
        .evaluateAll((images) =>
          images.every(
            (image) =>
              image instanceof HTMLImageElement &&
              (image.loading === 'lazy' ||
                (image.complete && image.naturalWidth > 0)),
          ),
        ),
      path,
    ).toBe(true);
  }
});

test('Polish lineup media keeps its localized failure and cleanup flow', async ({
  page,
}) => {
  await page.route('https://cdn.cssensei.com/**', (route) =>
    route.fulfill({
      status: 404,
      contentType: 'text/plain',
      body: 'Local missing-media fixture',
    }),
  );
  await page.goto('/pl/lineups/mirage/');
  const dialog = page.locator('#lineup-video');
  const video = dialog.locator('video');
  await expect(video).not.toHaveAttribute('src');
  await page.locator('a[data-video]').first().click();
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('.video-dialog__error')).toContainText(
    'Nie udało się odtworzyć filmu',
  );
  await expect(
    dialog.getByRole('link', { name: 'Otwórz plik wideo' }),
  ).toBeVisible();
  await dialog.getByRole('button', { name: 'Zamknij film' }).click();
  await expect(dialog).toBeHidden();
  await expect(video).not.toHaveAttribute('src');
});

test('language links preserve the equivalent deep page, valid fragment and safe campaign query', async ({
  page,
}) => {
  await page.goto(
    '/lineups/mirage/?utm_source=fixture&redirect=https://example.test#main',
  );
  await switchLanguage(page, 'Polski');
  await expect(page).toHaveURL('/pl/lineups/mirage/?utm_source=fixture#main');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pl');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://therushb.com/pl/lineups/mirage/',
  );
  await switchLanguage(page, 'English');
  await expect(page).toHaveURL('/lineups/mirage/?utm_source=fixture#main');
});

test('Polish calculator and clipboard keep calculations and command literals intact', async ({
  page,
}) => {
  await page.goto('/pl/tools/faceit-elo-calculator/');
  const form = page.locator('[data-elo-calculator]');
  await expect(form.locator('[data-out="matches"]')).toHaveText('281');
  await expect(form.locator('[data-out="note"]')).toContainText('2,5 Elo');
  await form.locator('[name="elo"]').fill('');
  await expect(form.locator('[data-field-error="elo"]')).toContainText(
    'Uzupełnij',
  );
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: undefined,
    }),
  );
  await page.goto('/pl/binds/');
  const block = page.locator('.code-block').first();
  const command = await block.locator('pre').textContent();
  await block.getByRole('button', { name: 'Kopiuj', exact: true }).click();
  await expect(block.getByRole('button')).toHaveText('Tekst zaznaczony');
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe(
    command,
  );
});

test('Polish contact failure and retry use localized feedback and retain input', async ({
  page,
}) => {
  let calls = 0;
  await page.route('https://formspree.io/f/mjkvkvlk', (route) =>
    route.fulfill({
      status: ++calls === 1 ? 503 : 200,
      contentType: 'application/json',
      headers: { 'access-control-allow-origin': '*' },
      body: '{}',
    }),
  );
  await page.goto('/pl/contact/');
  const form = page.locator('[data-contact-form]');
  await form.locator('[name="email"]').fill('fixture@example.test');
  await form
    .locator('[name="message"]')
    .fill('Wiadomość testowa — tylko lokalnie.');
  await form.locator('[type="submit"]').click();
  await expect(form.locator('.form__status')).toContainText(
    'Nie udało się wysłać',
  );
  await expect(form.locator('[name="message"]')).toHaveValue(
    'Wiadomość testowa — tylko lokalnie.',
  );
  await form.locator('[type="submit"]').click();
  await expect(form.locator('.form__status')).toContainText(
    'Wiadomość wysłana',
  );
  expect(calls).toBe(2);
});

test('native language switching and compact download stay work without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 320, height: 740 },
  });
  await context.route('https://formspree.io/**', (route) =>
    route.abort('blockedbyclient'),
  );
  try {
    const page = await context.newPage();
    await page.goto('/guides/');
    await switchLanguage(page, 'Polski');
    await expect(page).toHaveURL('/pl/guides/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'pl');
    await page.goto('/pl/download/');
    await switchLanguage(page, 'English');
    await expect(page).toHaveURL('/download/?stay=1');
    await expect(page.locator('.store-buttons a')).toHaveCount(2);
  } finally {
    await context.close();
  }
});

for (const width of [320, 390, 901, 1024, 1100, 1440]) {
  test(`Polish landing and header remain accessible at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/pl/');
    await expect(page.locator('.language-switch')).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth + 1,
      ),
    ).toBe(true);
    if (width > 900) {
      const logo = await page.locator('.site-header__logo').boundingBox();
      const nav = await page.locator('#site-nav').boundingBox();
      const actions = await page.locator('.site-header__actions').boundingBox();
      expect(logo!.width).toBeGreaterThanOrEqual(96);
      expect(logo!.x + logo!.width).toBeLessThanOrEqual(nav!.x);
      expect(nav!.x + nav!.width).toBeLessThanOrEqual(actions!.x);
    }
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
    await expect(
      page.locator('.footer-bar__links a[href="/privacy.html"]'),
    ).toContainText('po angielsku');
    if (width < 900) {
      const button = page.locator('.burger');
      await button.click();
      await expect(button).toHaveAccessibleName('Zamknij menu');
      await button.press('Escape');
      await expect(button).toHaveAttribute('aria-expanded', 'false');
    }
  });
}

test('language switching uses the current section after in-page navigation', async ({
  page,
}) => {
  await page.goto('/pl/#features');
  await page.locator('#site-nav a[href="/pl/#contact"]').click();
  await expect(page).toHaveURL('/pl/#contact');
  await switchLanguage(page, 'English');
  await expect(page).toHaveURL('/#contact');
});

test('Polish content pages reflow at narrow, zoom-equivalent and landscape widths', async ({
  page,
}) => {
  for (const viewport of [
    { width: 320, height: 740 },
    { width: 640, height: 900 },
    { width: 844, height: 390 },
  ]) {
    await page.setViewportSize(viewport);
    for (const path of [
      '/pl/lineups/mirage/',
      '/pl/tools/faceit-elo-calculator/',
      '/pl/contact/',
      '/pl/guides/cs2-practice-commands/',
      '/pl/updates/',
    ]) {
      await page.goto(path);
      await expect(page.locator('h1')).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth + 1,
        ),
        `${path} at ${viewport.width}px`,
      ).toBe(true);
    }
  }
});

test('language disclosure is compact, keyboard accessible and dismisses naturally', async ({
  page,
}) => {
  await page.goto('/pl/lineups/mirage/');
  const picker = page.locator('[data-language-picker]');
  const trigger = picker.locator('summary');
  await expect(trigger).toHaveAccessibleName('Język strony: PL — Polski');
  await expect(picker.locator('.language-switch__options')).toBeHidden();
  const bounds = await trigger.boundingBox();
  expect(bounds!.width).toBeLessThan(100);
  await trigger.focus();
  await trigger.press('Enter');
  await expect(
    picker.getByRole('link', { name: 'English', exact: true }),
  ).toBeVisible();
  await trigger.press('Escape');
  await expect(picker.locator('.language-switch__options')).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page.locator('h1').click();
  await expect(picker.locator('.language-switch__options')).toBeHidden();
  await trigger.focus();
  await trigger.press('Enter');
  await page.keyboard.press('Tab');
  await expect(
    picker.getByRole('link', { name: 'English', exact: true }),
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/lineups/mirage/');
});
