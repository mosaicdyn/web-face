import {
  expect,
  test,
  type Browser,
  type Page,
  type Route,
} from '@playwright/test';
import { editorialRoutes } from '../../src/data/editorial-routes';

const FORM_ENDPOINT = 'https://formspree.io/f/mjkvkvlk';
const defaultBaseURL = 'http://127.0.0.1:4322';
const formResponse = (route: Route, status = 200) =>
  route.fulfill({
    status,
    contentType: 'application/json',
    headers: { 'access-control-allow-origin': '*' },
    body: JSON.stringify(
      status < 400 ? { ok: true } : { error: 'Fixture failure' },
    ),
  });

async function contactPage(page: Page, home = false): Promise<void> {
  await page.goto(home ? '/' : '/contact-us.html');
  await expect(page.locator('[data-contact-form]')).toHaveAttribute(
    'aria-busy',
    'false',
  );
}

async function fillContact(page: Page, home = false): Promise<void> {
  const form = page.locator('[data-contact-form]');
  if (home) await form.locator('[name="name"]').fill('Browser Test');
  await form.locator('[name="email"]').fill('visitor@example.test');
  await form
    .locator('[name="message"]')
    .fill('A synthetic local test message.');
}

async function offlineContext(browser: Browser, baseURL: string | undefined) {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
    baseURL: baseURL ?? defaultBaseURL,
  });
  // New contexts do not inherit the page fixture route. Block the live service
  // before creating a page; individual native-submission tests override it.
  await context.route('https://formspree.io/**', (route) =>
    route.abort('blockedbyclient'),
  );
  return context;
}

test.beforeEach(async ({ page }) => {
  // Every form test must explicitly replace this handler with a local response.
  // Unexpected submissions cannot escape to the real contact service.
  await page.route('https://formspree.io/**', (route) =>
    route.abort('blockedbyclient'),
  );
  await page.route('https://cdn.cssensei.com/**', (route) =>
    route.abort('blockedbyclient'),
  );
});

test('mobile navigation supports keyboard close and resets its accessible state after a link', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const button = page.locator('.burger');
  const nav = page.locator('#site-nav');
  await expect(button).toBeVisible();
  await button.click();
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await expect(nav).toBeVisible();
  await button.press('Escape');
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await expect(button).toHaveAccessibleName('Open menu');
  await expect(button).toBeFocused();
  await button.click();
  await nav.getByRole('link', { name: 'Contact', exact: true }).click();
  await expect(page).toHaveURL(/\/#contact$/);
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await expect(button).toHaveAccessibleName('Open menu');
});

test('crossing the navigation breakpoint clears an open mobile menu', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const button = page.locator('.burger');
  await button.click();
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#site-nav')).toBeVisible();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(button).toHaveAccessibleName('Open menu');
  await expect(page.locator('#site-nav')).toBeHidden();
});

test('contact validation exposes invalid fields without making a request', async ({
  page,
}) => {
  let requests = 0;
  await page.route(FORM_ENDPOINT, async (route) => {
    requests += 1;
    await formResponse(route);
  });
  await contactPage(page);
  const form = page.locator('[data-contact-form]');
  await form.locator('[name="email"]').fill('invalid-email');
  await form.locator('[name="message"]').fill('Synthetic message');
  await form.getByRole('button', { name: 'Send', exact: true }).click();
  await expect(form.locator('[name="email"]')).toHaveAttribute(
    'aria-invalid',
    'true',
  );
  await expect(form.locator('[data-field-error="email"]')).not.toBeEmpty();
  expect(requests).toBe(0);
});

test('a pending contact request cannot be duplicated and preserves edits made while sending', async ({
  page,
}) => {
  let requests = 0;
  let release!: () => void;
  const pending = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route(FORM_ENDPOINT, async (route) => {
    requests += 1;
    await pending;
    await formResponse(route);
  });
  await contactPage(page, true);
  await fillContact(page, true);
  const form = page.locator('[data-contact-form]');
  const submit = form.locator('[type="submit"]');
  try {
    await submit.click();
    await expect(form).toHaveAttribute('aria-busy', 'true');
    await expect.poll(() => requests).toBe(1);
    await form
      .locator('[name="message"]')
      .fill('An edit made while the first message is sending.');
    await expect(submit).toBeDisabled();
    // Keyboard/programmatic submission must have the same pending guard as click.
    await form.evaluate((element) => {
      (element as HTMLFormElement).requestSubmit();
      (element as HTMLFormElement).requestSubmit();
    });
    release();
    await expect(form).toHaveAttribute('data-state', 'success');
    await expect(form).toHaveAttribute('aria-busy', 'false');
    await expect(form.locator('[name="message"]')).toHaveValue(
      'An edit made while the first message is sending.',
    );
    await expect(form.locator('.form__status')).toContainText(
      'Your edits are still here',
    );
    expect(requests).toBe(1);
  } finally {
    release();
  }
});

test('contact failure retains input and a successful retry resets it', async ({
  page,
}) => {
  let requests = 0;
  await page.route(FORM_ENDPOINT, async (route) => {
    requests += 1;
    await formResponse(route, requests === 1 ? 503 : 200);
  });
  await contactPage(page);
  await fillContact(page);
  const form = page.locator('[data-contact-form]');
  const submit = form.locator('[type="submit"]');
  await submit.click();
  await expect(form).toHaveAttribute('data-state', 'error');
  await expect(form.locator('[name="email"]')).toHaveValue(
    'visitor@example.test',
  );
  await expect(form.locator('[name="message"]')).toHaveValue(
    'A synthetic local test message.',
  );
  await expect(submit).toBeEnabled();
  await expect(form.locator('.form__status')).toContainText('Try again');
  await submit.click();
  await expect(form).toHaveAttribute('data-state', 'success');
  await expect(form.locator('[name="email"]')).toHaveValue('');
  await expect(form.locator('[name="message"]')).toHaveValue('');
  expect(requests).toBe(2);
});

test('a network failure leaves contact input and support fallback usable', async ({
  page,
}) => {
  await page.route(FORM_ENDPOINT, (route) => route.abort('failed'));
  await contactPage(page);
  await fillContact(page);
  const form = page.locator('[data-contact-form]');
  await form.locator('[type="submit"]').click();
  await expect(form).toHaveAttribute('data-state', 'error');
  await expect(form.locator('[name="message"]')).toHaveValue(
    'A synthetic local test message.',
  );
  await expect(form.locator('[type="submit"]')).toBeEnabled();
  await expect(
    form.getByRole('link', { name: 'support@therushb.com' }),
  ).toHaveAttribute('href', 'mailto:support@therushb.com');
});

test('valid browser-filled values work without requiring an input event', async ({
  page,
}) => {
  let requests = 0;
  await page.route(FORM_ENDPOINT, async (route) => {
    requests += 1;
    await formResponse(route);
  });
  await contactPage(page);
  const form = page.locator('[data-contact-form]');
  // Simulate the browser populating controls without dispatching input events.
  await form.evaluate((element) => {
    const controls = (element as HTMLFormElement).elements;
    (controls.namedItem('email') as HTMLInputElement).value =
      'autofill@example.test';
    (controls.namedItem('message') as HTMLTextAreaElement).value =
      'A synthetic browser-filled message.';
  });
  await expect(form.locator('[type="submit"]')).toBeEnabled();
  await form.locator('[type="submit"]').click();
  await expect(form).toHaveAttribute('data-state', 'success');
  expect(requests).toBe(1);
});

test('without JavaScript navigation and native contact submission remain usable', async ({
  browser,
  baseURL,
}) => {
  const context = await offlineContext(browser, baseURL);
  let requests = 0;
  await context.route(FORM_ENDPOINT, async (route) => {
    requests += 1;
    expect(route.request().method()).toBe('POST');
    expect(route.request().postData()).toContain('native%40example.test');
    await route.fulfill({
      status: 200,
      contentType: 'text/html',
      body: '<h1>Native submission captured locally</h1>',
    });
  });
  try {
    const page = await context.newPage();
    await page.goto('/');
    await page.getByRole('button', { name: 'Main menu', exact: true }).click();
    await expect(
      page
        .locator('#site-nav-fallback')
        .getByRole('link', { name: 'Nades', exact: true }),
    ).toBeVisible();
    await expect(page.locator('.cards .card').first()).toBeVisible();
    await page.goto('/contact-us.html');
    const form = page.locator('[data-contact-form]');
    await expect(form.locator('[type="submit"]')).toBeEnabled();
    await form.locator('[name="email"]').fill('native@example.test');
    await form.locator('[name="message"]').fill('Native fallback fixture');
    await form.locator('[type="submit"]').click();
    await expect(
      page.getByRole('heading', { name: 'Native submission captured locally' }),
    ).toBeVisible();
    expect(requests).toBe(1);
  } finally {
    await context.close();
  }
});

test('the calculator preserves defaults and rejects invalid range and step values visibly', async ({
  page,
}) => {
  await page.goto('/tools/faceit-elo-calculator/');
  const form = page.locator('[data-elo-calculator]');
  for (const [key, value] of Object.entries({
    level: '6',
    next: '51',
    diff: '701',
    netwins: '29',
    matches: '281',
  })) {
    await expect(form.locator(`[data-out="${key}"]`)).toHaveText(value);
  }
  const elo = form.locator('[name="elo"]');
  await elo.fill('');
  await expect(elo).toHaveAttribute('aria-invalid', 'true');
  await expect(form.locator('[data-out="matches"]')).toHaveText('—');
  await expect(form.locator('[data-field-error="elo"]')).not.toBeEmpty();
  await elo.fill('1300.5');
  await expect(form.locator('[data-field-error="elo"]')).toContainText(
    'whole number',
  );
  await elo.fill('6001');
  await expect(form.locator('[data-field-error="elo"]')).toContainText(
    'between 100 and 6000',
  );
  await elo.fill('1300');
  await expect(elo).toHaveAttribute('aria-invalid', 'false');
  await expect(form.locator('[data-out="matches"]')).toHaveText('281');
});

test('the calculator derives asymmetric break-even guidance and handles reached goals', async ({
  page,
}) => {
  await page.goto('/tools/faceit-elo-calculator/');
  const form = page.locator('[data-elo-calculator]');
  await form.locator('summary').click();
  await form.locator('[name="gain"]').fill('10');
  await form.locator('[name="loss"]').fill('30');
  await form.locator('[name="wr"]').fill('60');
  await expect(form.locator('[data-out="note"]')).toContainText('above 75%');
  await expect(form.locator('[data-out="matches"]')).toHaveText('—');
  await form.locator('[name="wr"]').fill('75');
  await expect(form.locator('[data-out="note"]')).toContainText('cancel out');
  await form.locator('[name="wr"]').fill('80');
  await expect(form.locator('[data-out="matches"]')).toHaveText('351');
  await form.locator('[name="target"]').selectOption('1201');
  await expect(form.locator('[data-out="matches"]')).toHaveText('0');
  await expect(form.locator('[data-out="note"]')).toHaveText(
    'You are already there.',
  );
});

for (const unavailable of ['rejected', 'absent'] as const) {
  test(`clipboard ${unavailable} provides a real manual selection`, async ({
    page,
  }) => {
    await page.addInitScript((mode) => {
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value:
          mode === 'absent'
            ? undefined
            : {
                writeText: () =>
                  Promise.reject(
                    new DOMException(
                      'Fixture permission denial',
                      'NotAllowedError',
                    ),
                  ),
              },
      });
    }, unavailable);
    await page.goto('/binds/');
    const block = page.locator('.code-block').first();
    const text = await block.locator('pre').textContent();
    await block.getByRole('button', { name: 'Copy', exact: true }).click();
    await expect(block.getByRole('button')).toHaveText('Text selected');
    await expect(block.locator('[data-copy-status]')).toContainText('selected');
    expect(await page.evaluate(() => window.getSelection()?.toString())).toBe(
      text,
    );
  });
}

test('lineup media loads only on action and exposes recoverable errors with cleanup', async ({
  page,
}) => {
  let requests = 0;
  await page.route('https://cdn.cssensei.com/**', async (route) => {
    requests += 1;
    await route.fulfill({
      status: 404,
      contentType: 'text/plain',
      body: 'Local missing-media fixture',
    });
  });
  await page.goto('/lineups/mirage/');
  const dialog = page.locator('#lineup-video');
  const video = dialog.locator('video');
  const first = page.locator('a[data-video]').first();
  await expect(video).not.toHaveAttribute('src');
  expect(requests).toBe(0);
  const source = await first.getAttribute('data-video');
  await first.click();
  await expect(dialog).toBeVisible();
  await expect(video).toHaveAttribute('src', source!);
  await expect(dialog.locator('.video-dialog__error')).toBeVisible();
  await expect(
    dialog.getByRole('link', { name: 'Open the video file' }),
  ).toHaveAttribute('href', source!);
  expect(requests).toBeGreaterThan(0);
  await dialog
    .getByRole('button', { name: 'Close video', exact: true })
    .click();
  await expect(dialog).toBeHidden();
  await expect(video).not.toHaveAttribute('src');
  await expect(first).toBeFocused();
  await first.click();
  await expect(dialog).toBeVisible();
  await dialog
    .getByRole('button', { name: 'Close video', exact: true })
    .press('Escape');
  await expect(dialog).toBeHidden();
  await expect(video).not.toHaveAttribute('src');
  await expect(first).toBeFocused();
});

test('continuous animation follows reduced motion without added control buttons', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const section = page.locator('.trusted');
  const track = section.locator('.marquee__track').first();
  await section.locator('.marquee').scrollIntoViewIfNeeded();
  await expect(
    page.locator('[data-motion-toggle], .motion-toggle'),
  ).toHaveCount(0);
  await expect(
    page.getByRole('button', {
      name: /pause animation|resume animation|motion reduced/i,
    }),
  ).toHaveCount(0);
  await expect(track).toHaveCSS('animation-play-state', 'running');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(track).toHaveCSS('animation-play-state', 'paused');
  const clones = section.locator('[data-motion-clone]');
  expect(await clones.count()).toBeGreaterThan(0);
  expect(
    await clones.evaluateAll((elements) =>
      elements.every(
        (element) =>
          element.getAttribute('aria-hidden') === 'true' &&
          (element as HTMLElement).inert,
      ),
    ),
  ).toBe(true);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(track).toHaveCSS('animation-play-state', 'running');
});

test('player rows pause for hover and keyboard focus and remain scrollable with reduced motion', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const row = page.locator('.marquee__row').first();
  const track = row.locator('.marquee__track');
  await row.scrollIntoViewIfNeeded();
  await row.hover();
  await expect(track).toHaveCSS('animation-play-state', 'paused');
  await page.mouse.move(0, 0);
  await expect(track).toHaveCSS('animation-play-state', 'running');
  await row.focus();
  await expect(track).toHaveCSS('animation-play-state', 'paused');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(row).toHaveCSS('overflow-x', 'auto');
  await expect(row.locator('[data-motion-clone]').first()).toBeHidden();
  const lastPlayer = track.locator('.chip:not([data-motion-clone])').last();
  await lastPlayer.scrollIntoViewIfNeeded();
  await expect(lastPlayer).toBeInViewport();
  expect(await row.evaluate((element) => element.scrollLeft)).toBeGreaterThan(
    0,
  );
});

const iosDownload =
  'https://apps.apple.com/app/apple-store/id6738445061?pt=127454210&ct=WebSite&mt=8';
const androidDownload =
  'https://play.google.com/store/apps/details?id=guide.pro.rush.b&referrer=utm_source%3Dtherushb.com%26utm_medium%3Dreferral%26utm_campaign%3DWebSite';

test('all localized homepage download buttons use the website campaigns', async ({
  page,
}) => {
  for (const path of ['/', '/pl/', '/uk/', '/pt-br/']) {
    await page.goto(`${path}?utm_source=fixture`);
    const groups = page.locator('.store-buttons');
    await expect(groups.first()).toBeAttached();
    for (const group of await groups.all()) {
      await expect(group.locator('[data-store="ios"]')).toHaveAttribute(
        'href',
        iosDownload,
      );
      await expect(group.locator('[data-store="android"]')).toHaveAttribute(
        'href',
        androidDownload,
      );
    }
  }
});

test('every localized homepage links to each tactics and setups map page', async ({
  page,
}) => {
  for (const prefix of ['', '/pl', '/uk', '/pt-br']) {
    await page.goto(`${prefix}/`);
    for (const route of editorialRoutes)
      await expect(
        page.locator(`main a.tile[href="${prefix}${route}"]`),
      ).toHaveCount(1);
  }
});

test('map lineup pages link to the tactics and setups pages of the same map only', async ({
  page,
}) => {
  const related =
    'main a.tile[href*="/tactics/"], main a.tile[href*="/setups/"]';
  for (const prefix of ['', '/pl', '/uk', '/pt-br'])
    for (const slug of ['mirage', 'inferno', 'dust2', 'nuke']) {
      await page.goto(`${prefix}/lineups/${slug}/`, {
        waitUntil: 'domcontentloaded',
      });
      const expected = editorialRoutes
        .filter((route) => route.endsWith(`/${slug}/`))
        .map((route) => `${prefix}${route}`);
      expect(
        await page
          .locator(related)
          .evaluateAll((links) =>
            links.map((link) => link.getAttribute('href')),
          ),
      ).toEqual(expected);
    }
});

test('the download stay override and no-JavaScript landing retain both store choices', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL: baseURL ?? defaultBaseURL,
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1',
    viewport: { width: 390, height: 844 },
  });
  await context.route('https://formspree.io/**', (route) =>
    route.abort('blockedbyclient'),
  );
  await context.route(
    /https:\/\/(apps\.apple\.com|play\.google\.com)\//,
    (route) => route.abort('blockedbyclient'),
  );
  try {
    const page = await context.newPage();
    await page.goto('/download/?stay=1');
    await expect(page).toHaveURL(/\/download\/\?stay=1$/);
    await expect(page.getByRole('link', { name: /App Store/ })).toHaveAttribute(
      'href',
      iosDownload,
    );
    await expect(
      page.getByRole('link', { name: /Google Play/ }),
    ).toHaveAttribute('href', androidDownload);
  } finally {
    await context.close();
  }
  const noScript = await offlineContext(browser, baseURL);
  try {
    const page = await noScript.newPage();
    await page.goto('/download/');
    await expect(page.getByRole('link', { name: /App Store/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Google Play/ })).toBeVisible();
  } finally {
    await noScript.close();
  }
});

test('mobile download navigation reaches only the expected intercepted store', async ({
  browser,
  baseURL,
}) => {
  for (const device of [
    {
      userAgent:
        'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1',
      touch: 1,
      expected: iosDownload,
    },
    {
      userAgent:
        'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36',
      touch: 1,
      expected: androidDownload,
    },
    {
      userAgent:
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15',
      touch: 5,
      expected: iosDownload,
    },
  ]) {
    const context = await browser.newContext({
      baseURL: baseURL ?? defaultBaseURL,
      userAgent: device.userAgent,
    });
    await context.route('https://formspree.io/**', (route) =>
      route.abort('blockedbyclient'),
    );
    await context.route(
      /https:\/\/(apps\.apple\.com|play\.google\.com)\//,
      (route) =>
        route.fulfill({
          status: 200,
          contentType: 'text/html',
          body: '<h1>Store navigation intercepted locally</h1>',
        }),
    );
    await context.addInitScript((touch) => {
      Object.defineProperty(navigator, 'maxTouchPoints', {
        configurable: true,
        get: () => touch,
      });
    }, device.touch);
    try {
      const page = await context.newPage();
      await page.goto('/download/', { waitUntil: 'commit' });
      await expect(page).toHaveURL(device.expected);
      await expect(
        page.getByRole('heading', {
          name: 'Store navigation intercepted locally',
        }),
      ).toBeVisible();
    } finally {
      await context.close();
    }
  }
});
