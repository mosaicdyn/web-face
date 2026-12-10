const initialized = new WeakSet<HTMLElement>();

export function initNavigation(): void {
  document.querySelectorAll<HTMLElement>('.site-header').forEach((header) => {
    const button = header.querySelector<HTMLButtonElement>('.burger');
    const nav = header.querySelector<HTMLElement>('#site-nav');
    if (!button || !nav || initialized.has(header)) return;
    initialized.add(header);
    const mobile = window.matchMedia('(max-width: 900px)');
    const setOpen = (open: boolean, restoreFocus = false) => {
      header.dataset.menuOpen = String(open);
      nav.classList.toggle('is-open', open);
      button.setAttribute('aria-expanded', String(open));
      button.setAttribute(
        'aria-label',
        open
          ? button.dataset.labelClose || 'Close menu'
          : button.dataset.labelOpen || 'Open menu',
      );
      if (restoreFocus) button.focus();
    };
    button.addEventListener('click', () =>
      setOpen(header.dataset.menuOpen !== 'true'),
    );
    header.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && header.dataset.menuOpen === 'true') {
        event.preventDefault();
        setOpen(false, true);
      }
    });
    nav.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('click', (event) => {
      if (
        header.dataset.menuOpen === 'true' &&
        event.target instanceof Node &&
        !header.contains(event.target)
      ) {
        setOpen(false);
      }
    });
    header.addEventListener('focusout', (event) => {
      if (
        event.relatedTarget instanceof Node &&
        !header.contains(event.relatedTarget)
      )
        setOpen(false);
    });
    mobile.addEventListener('change', () => setOpen(false));
    setOpen(false);
    // Only successful initialization enables the collapsed CSS presentation.
    header.dataset.menuReady = 'true';
  });
}
