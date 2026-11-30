import { motionPreference } from './preferences';

export function initFillText(): void {
  document.querySelectorAll<HTMLElement>('.fill-text').forEach((heading) => {
    if (heading.dataset.fillReady) return;
    const lines = heading.querySelectorAll<HTMLElement>('.fill-text__line');
    if (!lines.length) return;
    const preference = motionPreference();
    const words: HTMLSpanElement[] = [];
    lines.forEach((line) => {
      const fragment = document.createDocumentFragment();
      const tokens = (line.textContent ?? '').trim().split(/\s+/);
      tokens.forEach((token, index) => {
        const word = document.createElement('span');
        word.className = 'w';
        word.textContent = token;
        words.push(word);
        fragment.append(word);
        if (index < tokens.length - 1)
          fragment.append(document.createTextNode(' '));
      });
      line.replaceChildren(fragment);
    });
    heading.dataset.fillReady = 'true';
    let active = true;
    let frame = 0;
    const render = () => {
      frame = 0;
      const bounds = heading.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(
          1,
          (window.innerHeight - bounds.top) / (window.innerHeight * 0.65),
        ),
      );
      const count = preference.matches
        ? words.length
        : Math.round(progress * words.length);
      words.forEach((word, index) =>
        word.classList.toggle('is-lit', index < count),
      );
    };
    const schedule = () => {
      if (active && !preference.matches && !frame)
        frame = requestAnimationFrame(render);
    };
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          active = entry?.isIntersecting ?? false;
          if (active) render();
        },
        { rootMargin: '200px 0px' },
      );
      observer.observe(heading);
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    preference.addEventListener('change', () => {
      cancelAnimationFrame(frame);
      frame = 0;
      render();
    });
    render();
  });
}
