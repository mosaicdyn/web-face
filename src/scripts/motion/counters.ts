import { motionPreference } from './preferences';

export function initCounters(): void {
  const elements = Array.from(
    document.querySelectorAll<HTMLElement>('.count[data-to]'),
  );
  if (!elements.length) return;
  const preference = motionPreference();
  const frames = new Map<HTMLElement, number>();
  const end = (element: HTMLElement) => {
    cancelAnimationFrame(frames.get(element) ?? 0);
    frames.delete(element);
    const value = Number(element.dataset.to);
    if (Number.isFinite(value)) element.textContent = `+${value}`;
  };
  const run = (element: HTMLElement) => {
    const target = Number(element.dataset.to);
    if (!Number.isFinite(target) || preference.matches) {
      end(element);
      return;
    }
    let start: number | undefined;
    const tick = (time: number) => {
      start ??= time;
      const progress = Math.min(1, (time - start) / 1400);
      const value = Math.round(target * (1 - Math.pow(1 - progress, 3)));
      element.textContent = `+${value}`;
      if (progress < 1) frames.set(element, requestAnimationFrame(tick));
      else frames.delete(element);
    };
    frames.set(element, requestAnimationFrame(tick));
  };
  if (preference.matches || !('IntersectionObserver' in window)) {
    elements.forEach(end);
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.target instanceof HTMLElement) {
          run(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 },
  );
  elements.forEach((element) => observer.observe(element));
  preference.addEventListener('change', () => {
    if (!preference.matches) return;
    observer.disconnect();
    elements.forEach(end);
  });
}
