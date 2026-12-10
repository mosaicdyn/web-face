const FORWARDED_QUERY_KEYS = new Set([
  'stay',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
]);
const MAX_QUERY_VALUE_LENGTH = 200;

interface LanguageLinkContext {
  currentUrl: URL;
  baseUrl: string;
  hasFragment(id: string): boolean;
}

/** Native destinations remain authoritative; only valid current context is added. */
export function languageLinkHref(
  nativeHref: string,
  context: LanguageLinkContext,
): string {
  const target = new URL(nativeHref, context.baseUrl);
  const current = context.currentUrl;
  for (const [key, value] of current.searchParams) {
    if (key === 'stay' && value !== '1') continue;
    if (
      FORWARDED_QUERY_KEYS.has(key) &&
      value.length <= MAX_QUERY_VALUE_LENGTH &&
      !/[\u0000-\u001f]/.test(value)
    )
      target.searchParams.set(key, value);
  }
  if (current.hash) {
    try {
      const id = decodeURIComponent(current.hash.slice(1));
      if (context.hasFragment(id)) target.hash = current.hash;
    } catch {
      // Malformed percent encoding must not break ordinary language navigation.
    }
  }
  return target.href;
}
