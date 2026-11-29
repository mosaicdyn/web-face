import { motionPreference } from './preferences';

export function initMarquees(): void {
  document
    .querySelectorAll<HTMLElement>('.marquee, .ribbon')
    .forEach((container) => {
      if (container.dataset.marqueeReady) return;
      const tracks = container.querySelectorAll<HTMLElement>(
        '.marquee__track, .ribbon__track',
      );
      if (!tracks.length) return;
      const preference = motionPreference();
      const control =
        container.querySelector<HTMLButtonElement>('[data-motion-toggle]') ??
        container
          .closest('[data-motion-container]')
          ?.querySelector<HTMLButtonElement>('[data-motion-toggle]');
      tracks.forEach((track) => {
        Array.from(track.children).forEach((item) => {
          const clone = item.cloneNode(true);
          if (!(clone instanceof HTMLElement)) return;
          clone.setAttribute('aria-hidden', 'true');
          clone.inert = true;
          clone.dataset.motionClone = 'true';
          clone.removeAttribute('id');
          clone
            .querySelectorAll('[id]')
            .forEach((element) => element.removeAttribute('id'));
          clone
            .querySelectorAll<HTMLElement>(
              'a,button,input,select,textarea,[tabindex]',
            )
            .forEach((element) => element.setAttribute('tabindex', '-1'));
          track.append(clone);
        });
      });
      container.dataset.marqueeReady = 'true';
      let paused = preference.matches;
      let offscreen = false;
      const sync = () => {
        const stopped =
          paused || preference.matches || offscreen || document.hidden;
        container.dataset.motionRunning = String(!stopped);
        container.dataset.motionPaused = String(paused || preference.matches);
        if (control) {
          control.hidden = false;
          control.disabled = preference.matches;
          control.setAttribute(
            'aria-pressed',
            String(paused || preference.matches),
          );
          control.textContent = preference.matches
            ? 'Motion reduced'
            : paused
              ? 'Resume animation'
              : 'Pause animation';
        }
      };
      control?.addEventListener('click', () => {
        paused = !paused;
        sync();
      });
      preference.addEventListener('change', () => {
        paused = preference.matches;
        sync();
      });
      document.addEventListener('visibilitychange', sync);
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(([entry]) => {
          offscreen = !(entry?.isIntersecting ?? false);
          sync();
        });
        observer.observe(container);
      }
      sync();
    });
}
