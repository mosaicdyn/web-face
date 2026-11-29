import { test, expect } from '@playwright/test';

test('footer keeps its lit fallback without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
    reducedMotion: 'no-preference',
  });
  try {
    const page = await context.newPage();
    await page.goto('/');
    const scene = page.locator('#footer-scene');
    await expect(scene).not.toHaveAttribute('data-lamp-ready', 'true');
    await expect(scene.locator('.footer-scene__img--3')).toHaveCSS(
      'opacity',
      '1',
    );
  } finally {
    await context.close();
  }
});

test('footer lamp preserves its dark lead-in and original flicker timings', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const scene = page.locator('#footer-scene');
  await expect(scene).toHaveAttribute('data-lamp-ready', 'true');
  await scene.evaluate((element) => {
    const observer = new MutationObserver(() => {
      if (!element.classList.contains('is-lit')) return;
      const image = element.querySelector('.footer-scene__img--3')!;
      element.setAttribute(
        'data-test-initial-opacity',
        getComputedStyle(image).opacity,
      );
      observer.disconnect();
    });
    observer.observe(element, { attributes: true, attributeFilter: ['class'] });
  });
  await scene.scrollIntoViewIfNeeded();
  await expect(scene).toHaveAttribute('data-test-initial-opacity', '0');
  const image = scene.locator('.footer-scene__img--3');
  await expect(image).toHaveCSS('animation-name', 'lamp-on');
  await expect(image).toHaveCSS('animation-delay', '0.55s');
  await expect(image).toHaveCSS('animation-duration', '1.1s');
  await expect(scene.locator('.footer-scene__img--2')).toHaveCSS(
    'animation-delay',
    '0.15s',
  );
  await expect(scene.locator('.footer-scene__img--2')).toHaveCSS(
    'animation-duration',
    '0.5s',
  );
  await expect(image).toHaveCSS('opacity', '1');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(image).toHaveCSS('opacity', '1');
});

for (const resize of [false, true]) {
  test(`footer lamp remains reachable on a short wide viewport${resize ? ' after resize' : ''}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.setViewportSize(
      resize ? { width: 1440, height: 1000 } : { width: 1920, height: 390 },
    );
    await page.goto('/');
    const scene = page.locator('#footer-scene');
    await expect(scene).toHaveAttribute('data-lamp-ready', 'true');
    if (resize) await page.setViewportSize({ width: 1920, height: 390 });
    await scene.scrollIntoViewIfNeeded();
    await expect(scene).toHaveClass(/is-lit/);
    const image = scene.locator('.footer-scene__img--3');
    await expect(image).toHaveCSS('animation-delay', '0.55s');
    await expect(image).toHaveCSS('animation-duration', '1.1s');
    await expect(image).toHaveCSS('opacity', '1');
  });
}
