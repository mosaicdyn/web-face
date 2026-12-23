import { BODY_KEYS, type ContentPage } from '../../data/pages/types';

export function assertRecord(
  value: unknown,
  location: string,
): asserts value is Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error(`${location}: expected an object`);
  }
}

export function assertText(
  value: unknown,
  location: string,
): asserts value is string {
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`${location}: expected non-empty text`);
  }
}

export function assertCount(
  value: unknown,
  location: string,
): asserts value is number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value < 0) {
    throw new Error(`${location}: expected a non-negative safe integer`);
  }
}

export function assertIsoDate(
  value: unknown,
  location: string,
): asserts value is string {
  assertText(value, location);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(value) ||
    !Number.isFinite(Date.parse(`${value}T00:00:00Z`)) ||
    new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) !== value
  ) {
    throw new Error(`${location}: expected a valid ISO calendar date`);
  }
}

/** Only trusted authored inline markup is allowed in rich copy, never executable markup. */
function assertRichText(value: string, location: string) {
  if (
    /<\s*(?:script|iframe|object|embed|style)\b|\bon\w+\s*=|(?:javascript|data)\s*:/i.test(
      value,
    )
  ) {
    throw new Error(`${location}: executable markup is not allowed in content`);
  }
}

export function validatePages(input: readonly ContentPage[]) {
  const seen = new Set<string>();
  for (const page of input) {
    const at = `page ${page.slug || '<missing slug>'}`;
    if (!/^[a-z0-9-]+(?:\/[a-z0-9-]+)*\/$/.test(page.slug)) {
      throw new Error(`${at}: expected a lowercase slash-terminated slug`);
    }
    if (seen.has(page.slug)) throw new Error(`${at}: duplicate route`);
    seen.add(page.slug);
    if (!BODY_KEYS.includes(page.bodyKey))
      throw new Error(`${at}.bodyKey: unknown template`);
    for (const key of [
      'title',
      'description',
      'crumb',
      'h1',
      'lead',
    ] as const) {
      assertText(page[key], `${at}.${key}`);
      assertRichText(page[key], `${at}.${key}`);
    }
    if (page.updated) assertIsoDate(page.updated, `${at}.updated`);
    if (page.article && !page.updated) {
      throw new Error(`${at}: article requires an explicit editorial date`);
    }
    if (page.published) {
      assertIsoDate(page.published, `${at}.published`);
      if (!page.updated || page.published > page.updated)
        throw new Error(`${at}: published date must not follow updated date`);
    }
    for (const [index, image] of (page.screens ?? []).entries()) {
      if (!/^[a-z0-9-]+\.(?:webp|png|jpg)$/.test(image[0])) {
        throw new Error(`${at}.screens[${index}]: invalid image reference`);
      }
      assertText(image[1], `${at}.screens[${index}].alt`);
    }
    for (const [index, [question, answer]] of (page.faq ?? []).entries()) {
      assertText(question, `${at}.faq[${index}].question`);
      assertText(answer, `${at}.faq[${index}].answer`);
      assertRichText(answer, `${at}.faq[${index}].answer`);
    }
  }
}
