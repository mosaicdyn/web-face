import { motionPreference } from './preferences';

export function initReveal(): void {
  const elements = Array.from(
    document.querySelectorAll<HTMLElement>('.reveal'),
  );
  if (!elements.length) return;
  const preference = motionPreference();
  let observer: IntersectionObserver | undefined;
  const showAll = () => {
    observer?.disconnect();
    elements.forEach((element) => {
      element.classList.add('is-visible');
      delete element.dataset.revealReady;
    });
  };
  if (preference.matches || !('IntersectionObserver' in window)) {
    showAll();
    return;
  }
  try {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer?.unobserve(entry.target);
        });
      },
      { threshold: 0.15 },
    );
    elements.forEach((element) => {
      // Already visible content never flashes out during enhancement.
      const bounds = element.getBoundingClientRect();
      if (bounds.top < window.innerHeight && bounds.bottom > 0) {
        element.classList.add('is-visible');
      } else {
        element.dataset.revealReady = 'true';
        observer?.observe(element);
      }
    });
    preference.addEventListener('change', showAll);
  } catch {
    showAll();
  }
}
