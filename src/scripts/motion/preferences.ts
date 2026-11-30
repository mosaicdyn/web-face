/** Read a live preference instead of caching it for the lifetime of the page. */
export function motionPreference(): MediaQueryList {
  return window.matchMedia('(prefers-reduced-motion: reduce)');
}
