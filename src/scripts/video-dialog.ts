import { parseLocale } from '../i18n/routes';
import { messages } from '../i18n/messages';
const initialized = new WeakSet<HTMLDialogElement>();

export function initVideoDialogs(): void {
  const dialog = document.querySelector<HTMLDialogElement>('#lineup-video');
  if (
    !dialog ||
    typeof dialog.showModal !== 'function' ||
    initialized.has(dialog)
  )
    return;
  const video = dialog.querySelector<HTMLVideoElement>('video');
  const title = dialog.querySelector<HTMLElement>('.video-dialog__title');
  const error = dialog.querySelector<HTMLElement>('.video-dialog__error');
  const fallback = dialog.querySelector<HTMLAnchorElement>(
    '[data-video-fallback]',
  );
  if (!video || !title || !error || !fallback) return;
  initialized.add(dialog);
  let opener: HTMLAnchorElement | null = null;
  const showError = () => {
    error.hidden = false;
  };
  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[data-video]');
    if (link) {
      // Modified clicks retain the normal file-link behavior.
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey ||
        event.button !== 0
      )
        return;
      const source = link.dataset.video;
      if (!source) return;
      event.preventDefault();
      opener = link;
      title.textContent =
        link.dataset.title ||
        messages(parseLocale(document.documentElement.lang)).video;
      fallback.href = source;
      error.hidden = true;
      video.src = source;
      try {
        dialog.showModal();
      } catch {
        video.removeAttribute('src');
        // Keep the original action useful if modal opening is unavailable.
        window.location.assign(link.href);
        return;
      }
      void video.play().catch((reason: unknown) => {
        // Autoplay rejection still leaves native playback controls usable.
        if (
          !(reason instanceof DOMException && reason.name === 'NotAllowedError')
        )
          showError();
      });
      return;
    }
    if (event.target.closest('[data-close]') && dialog.contains(event.target))
      dialog.close();
    if (event.target === dialog) {
      const bounds = dialog.getBoundingClientRect();
      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      )
        dialog.close();
    }
  });
  video.addEventListener('error', showError);
  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
    error.hidden = true;
    opener?.focus();
    opener = null;
  });
}
