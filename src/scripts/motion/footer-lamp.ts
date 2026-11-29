import { motionPreference } from './preferences';

export function initFooterLamp(): void {
  const scene = document.getElementById('footer-scene');
  if (!scene) return;
  const preference = motionPreference();
  let observer: IntersectionObserver | undefined;
  let threshold: number | undefined;
  const light = () => {
    scene.classList.add('is-lit');
    observer?.disconnect();
    window.removeEventListener('resize', observe);
    preference.removeEventListener('change', onPreferenceChange);
  };
  function onPreferenceChange() {
    if (preference.matches) light();
  }
  function observe() {
    const height = scene!.getBoundingClientRect().height;
    const visibleRatio =
      height > 0 ? Math.min(1, window.innerHeight / height) : 1;
    // Retain the original trigger unless the viewport cannot expose 35% of the scene.
    const nextThreshold = visibleRatio >= 0.35 ? 0.35 : visibleRatio * 0.8;
    if (nextThreshold === threshold) return;
    threshold = nextThreshold;
    observer?.disconnect();
    observer = new IntersectionObserver(
      (entries) => {
        if (
          entries.some(
            (entry) =>
              entry.isIntersecting && entry.intersectionRatio >= nextThreshold,
          )
        )
          light();
      },
      { threshold: nextThreshold },
    );
    observer.observe(scene!);
  }
  if (preference.matches || !('IntersectionObserver' in window)) {
    light();
    return;
  }
  scene.dataset.lampReady = 'true';
  observe();
  window.addEventListener('resize', observe);
  preference.addEventListener('change', onPreferenceChange);
}
