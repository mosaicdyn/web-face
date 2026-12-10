import { languageLinkHref } from '../i18n/url-context';

const initialized = new WeakSet<HTMLAnchorElement>();
const initializedPickers = new WeakSet<HTMLDetailsElement>();

function initPicker(picker: HTMLDetailsElement): void {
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
}

function initLink(link: HTMLAnchorElement): void {
  if (initialized.has(link)) return;
  initialized.add(link);
  const nativeHref = link.getAttribute('href')!;
  const update = () => {
    link.href = languageLinkHref(nativeHref, {
      currentUrl: new URL(window.location.href),
      baseUrl: document.baseURI,
      hasFragment: (id) => !!document.getElementById(id),
    });
  };
  update();
  window.addEventListener('hashchange', update);
  link.addEventListener('focus', update);
  link.addEventListener('pointerdown', update);
  link.addEventListener('click', update);
}

/** Idempotent enhancement; native links and disclosure work without scripts. */
export function initLanguageLinks(): void {
  document
    .querySelectorAll<HTMLDetailsElement>('[data-language-picker]')
    .forEach(initPicker);
  document
    .querySelectorAll<HTMLAnchorElement>('a[data-language-link]')
    .forEach(initLink);
}
