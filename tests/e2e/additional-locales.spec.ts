import { editorialRoutes } from '../../src/data/editorial-routes';
import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { localeConfig } from '../../src/i18n/config';
import { publishedPaths } from '../../src/i18n/routing';
import { messages } from '../../src/i18n/messages';

async function switchLanguage(page: Page, name: string): Promise<void> {
  const picker = page.locator('[data-language-picker]');
  await picker.locator('summary').click();
  await picker.getByRole('link', { name, exact: true }).click();
}

test.beforeEach(async ({ page }) => {
  await page.route('https://formspree.io/**', (route) =>
    route.abort('blockedbyclient'),
  );
  await page.route('https://cdn.cssensei.com/**', (route) =>
    route.abort('blockedbyclient'),
  );
});

for (const locale of ['uk', 'pt-BR'] as const) {
  const { prefix, name } = localeConfig[locale];
  const copy = messages(locale);

  test(`${locale}: all static pages have regional language, complete media and four reciprocal alternatives`, async ({
    page,
  }) => {
    const bare = await page.request.get(prefix, { maxRedirects: 0 });
    expect(bare.status()).toBe(301);
    expect(bare.headers().location).toBe(`${prefix}/`);
    const paths = publishedPaths.filter((path) =>
      path.startsWith(`${prefix}/`),
    );
    expect(paths).toHaveLength(26 + editorialRoutes.length);
    for (const path of paths) {
      const response = await page.goto(
        `${path}${path.endsWith('/download/') ? '?stay=1' : ''}`,
      );
      expect(response?.status(), path).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', locale);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `https://therushb.com${path}`,
      );
      await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(
        5,
      );
      await expect(page.locator('link[hreflang="pt-BR"]')).toHaveAttribute(
        'href',
        /\/pt-br\//,
      );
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

  test(`${locale}: four-language disclosure preserves deep route, safe context and keyboard focus`, async ({
    page,
  }) => {
    await page.goto(
      `/lineups/mirage/?utm_source=fixture&redirect=unsafe#ct-smoke`,
    );
    await switchLanguage(page, name);
    await expect(page).toHaveURL(
      `${prefix}/lineups/mirage/?utm_source=fixture#ct-smoke`,
    );
    const picker = page.locator('[data-language-picker]');
    const trigger = picker.locator('summary');
    await trigger.focus();
    await trigger.press('ArrowDown');
    await expect(picker.getByRole('link')).toHaveCount(4);
    await expect(
      picker.getByRole('link', { name, exact: true }),
    ).toHaveAttribute('aria-current', 'page');
    await expect(
      picker.getByRole('link', { name: 'English', exact: true }),
    ).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
    await expect(picker.locator('.language-switch__options')).toBeHidden();
    await switchLanguage(
      page,
      locale === 'uk' ? 'Português (Brasil)' : 'Українська',
    );
    await expect(page).toHaveURL(
      `${locale === 'uk' ? '/pt-br' : '/uk'}/lineups/mirage/?utm_source=fixture#ct-smoke`,
    );
    await switchLanguage(page, 'Polski');
    await expect(page).toHaveURL(
      '/pl/lineups/mirage/?utm_source=fixture#ct-smoke',
    );
  });

  test(`${locale}: calculator and clipboard use translated feedback without changing results or commands`, async ({
    page,
  }) => {
    await page.goto(`${prefix}/tools/faceit-elo-calculator/`);
    const form = page.locator('[data-elo-calculator]');
    await expect(form.locator('[data-out="matches"]')).toHaveText('281');
    await expect(form.locator('[data-out="note"]')).toContainText('2,5');
    await form.locator('[name="elo"]').fill('');
    await expect(form.locator('[data-field-error="elo"]')).not.toBeEmpty();
    await expect(form.locator('[data-field-error="elo"]')).not.toContainText(
      'Enter',
    );
    await page.addInitScript(() =>
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: undefined,
      }),
    );
    await page.goto(`${prefix}/binds/`);
    const block = page.locator('.code-block').first();
    const literal = await block.locator('pre').textContent();
    await block.getByRole('button', { name: copy.copy, exact: true }).click();
    await expect(block.getByRole('button')).toHaveText(copy.selected);
    expect(await page.evaluate(() => window.getSelection()?.toString())).toBe(
      literal,
    );
  });

  test(`${locale}: contact validation, failure and retry retain user input`, async ({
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
    await page.goto(`${prefix}/contact/`);
    const form = page.locator('[data-contact-form]');
    const email = form.locator('[name="email"]');
    await email.fill('wrong');
    await email.blur();
    await expect(form.locator('[data-field-error="email"]')).toHaveText(
      copy.email,
    );
    await email.fill('fixture@example.test');
    await form
      .locator('[name="message"]')
      .fill(`Local fixture ${locale} — no external writes`);
    await form.locator('[type="submit"]').click();
    await expect(form.locator('.form__status')).toContainText(copy.sendError);
    await expect(form.locator('[name="message"]')).toHaveValue(
      `Local fixture ${locale} — no external writes`,
    );
    await form.locator('[type="submit"]').click();
    await expect(form.locator('.form__status')).toHaveText(copy.sent);
    expect(calls).toBe(2);
  });

  test(`${locale}: video failure and cleanup remain localized`, async ({
    page,
  }) => {
    await page.route('https://cdn.cssensei.com/**', (route) =>
      route.fulfill({ status: 404, body: 'Local missing media' }),
    );
    await page.goto(`${prefix}/lineups/mirage/`);
    const dialog = page.locator('#lineup-video');
    await page.locator('a[data-video]').first().click();
    await expect(dialog.locator('.video-dialog__error')).toContainText(
      copy.videoError,
    );
    await expect(
      dialog.getByRole('link', { name: copy.openVideo }),
    ).toBeVisible();
    await dialog.getByRole('button', { name: copy.closeVideo }).click();
    await expect(dialog).toBeHidden();
    await expect(dialog.locator('video')).not.toHaveAttribute('src');
  });

  test(`${locale}: native switching and compact download work without JavaScript`, async ({
    browser,
    baseURL,
  }) => {
    const context = await browser.newContext({
      baseURL,
      javaScriptEnabled: false,
      viewport: { width: 320, height: 740 },
    });
    try {
      const page = await context.newPage();
      await page.goto('/guides/');
      await switchLanguage(page, name);
      await expect(page).toHaveURL(`${prefix}/guides/`);
      await page.goto(`${prefix}/download/`);
      await switchLanguage(page, 'English');
      await expect(page).toHaveURL('/download/?stay=1');
      await expect(page.locator('.store-buttons a')).toHaveCount(2);
    } finally {
      await context.close();
    }
  });

  for (const width of [320, 390, 901, 1024, 1100, 1440]) {
    test(`${locale}: landing, header and open language dropdown are accessible at ${width}px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${prefix}/`);
      if (width > 900) {
        const logo = await page.locator('.site-header__logo').boundingBox();
        const nav = await page.locator('#site-nav').boundingBox();
        const actions = await page
          .locator('.site-header__actions')
          .boundingBox();
        expect(logo!.x + logo!.width).toBeLessThanOrEqual(nav!.x);
        expect(nav!.x + nav!.width).toBeLessThanOrEqual(actions!.x);
      }
      await expect(
        page.locator('.footer-bar__links a[href="/privacy.html"]'),
      ).toContainText(locale === 'uk' ? 'англійською' : 'inglês');
      await page.locator('[data-language-picker] summary').click();
      const bounds = await page
        .locator('.language-switch__options')
        .boundingBox();
      expect(bounds!.x).toBeGreaterThanOrEqual(0);
      expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBe(true);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    });
  }

  test(`${locale}: core content reflows at narrow, zoom-equivalent and landscape widths`, async ({
    page,
  }) => {
    for (const viewport of [
      { width: 320, height: 740 },
      { width: 640, height: 900 },
      { width: 844, height: 390 },
    ]) {
      await page.setViewportSize(viewport);
      for (const slug of [
        'lineups/mirage/',
        'lineups/he-grenades/',
        'tools/faceit-elo-calculator/',
        'contact/',
        'guides/cs2-practice-commands/',
        'updates/',
      ]) {
        await page.goto(`${prefix}/${slug}`);
        await expect(page.locator('h1')).toBeVisible();
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
          `${locale}/${slug} at ${viewport.width}`,
        ).toBe(true);
      }
    }
  });
}

test('Ukrainian glyphs load the self-hosted Cyrillic face and consistent display typography', async ({
  page,
}) => {
  await page.goto('/uk/');
  const result = await page.evaluate(async () => {
    const faces = await document.fonts.load(
      '800 24px Manrope',
      'Українська Ґґ Єє Іі Її',
    );
    await document.fonts.ready;
    const heading = getComputedStyle(document.querySelector('h1')!);
    return {
      loaded:
        faces.length > 0 && faces.every((font) => font.status === 'loaded'),
      family: heading.fontFamily,
      weight: heading.fontWeight,
      fontFiles: performance
        .getEntriesByType('resource')
        .map((entry) => entry.name)
        .filter((url) => /manrope-cyrillic.*\.woff2/.test(url)),
    };
  });
  expect(result.loaded).toBe(true);
  expect(result.family).toContain('Manrope');
  expect(result.weight).toBe('800');
  expect(result.fontFiles).toHaveLength(1);
});
