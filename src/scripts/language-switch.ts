const allowedQuery = new Set([
  'stay',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
]);
const initialized = new WeakSet<HTMLAnchorElement>();
const initializedPickers = new WeakSet<HTMLDetailsElement>();

/** Native hrefs stay authoritative; enhancement forwards only current, safe context. */
export function initLanguageLinks(): void {
  document
    .querySelectorAll<HTMLDetailsElement>('[data-language-picker]')
    .forEach((picker) => {
      if (initializedPickers.has(picker)) return;
      initializedPickers.add(picker);
      const trigger = picker.querySelector<HTMLElement>('summary');
      picker.addEventListener('keydown', (event) => {
        if (
          event.target === trigger &&
          ((event.key === 'Tab' && !event.shiftKey && picker.open) ||
            event.key === 'ArrowDown')
        ) {
          const firstOption = picker.querySelector<HTMLAnchorElement>(
            'a[data-language-link]',
          );
          if (firstOption) {
            event.preventDefault();
            picker.open = true;
            firstOption.focus();
          }
        }
        if (event.key === 'Escape' && picker.open) {
          event.preventDefault();
          event.stopPropagation();
          picker.open = false;
          trigger?.focus();
        }
      });
      picker.addEventListener('focusout', (event) => {
        if (
          event.relatedTarget instanceof Node &&
          !picker.contains(event.relatedTarget)
        )
          picker.open = false;
      });
      document.addEventListener('pointerdown', (event) => {
        if (event.target instanceof Node && !picker.contains(event.target))
          picker.open = false;
      });
      picker.addEventListener('toggle', () => {
        if (!picker.open) return;
        const header = picker.closest('.site-header');
        header
          ?.querySelector<HTMLButtonElement>('.burger[aria-expanded="true"]')
          ?.click();
        header
          ?.querySelector<HTMLDetailsElement>('.menu-fallback[open]')
          ?.removeAttribute('open');
      });
    });

  document
    .querySelectorAll<HTMLAnchorElement>('a[data-language-link]')
    .forEach((link) => {
      if (initialized.has(link)) return;
      initialized.add(link);
      const nativeHref = link.getAttribute('href')!;
      const update = () => {
        const target = new URL(nativeHref, document.baseURI);
        const current = new URL(window.location.href);
        for (const [key, value] of current.searchParams) {
          if (key === 'stay' && value !== '1') continue;
          if (
            allowedQuery.has(key) &&
            value.length <= 200 &&
            !/[\u0000-\u001f]/.test(value)
          )
            target.searchParams.set(key, value);
        }
        if (current.hash) {
          try {
            const id = decodeURIComponent(current.hash.slice(1));
            if (document.getElementById(id)) target.hash = current.hash;
          } catch {
            /* An invalid percent-encoded fragment must not break navigation. */
          }
        }
        link.href = target.href;
      };
      update();
      window.addEventListener('hashchange', update);
      link.addEventListener('focus', update);
      link.addEventListener('pointerdown', update);
      link.addEventListener('click', update);
    });
}
