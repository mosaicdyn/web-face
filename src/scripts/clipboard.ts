const initialized = new WeakSet<HTMLElement>();

export function initClipboard(): void {
  document.querySelectorAll<HTMLElement>('.code-block').forEach((block) => {
    const button = block.querySelector<HTMLButtonElement>('.code-block__copy');
    const pre = block.querySelector<HTMLPreElement>('pre');
    if (!button || !pre || initialized.has(block)) return;
    initialized.add(block);
    button.hidden = false;
    const feedback = block.querySelector<HTMLElement>('[data-copy-status]');
    let timer: ReturnType<typeof setTimeout> | undefined;
    const announce = (label: string, message: string) => {
      button.textContent = label;
      if (feedback) feedback.textContent = message;
    };
    const select = () => {
      pre.focus();
      const selection = window.getSelection();
      if (!selection) {
        announce(
          'Select the text',
          'Copy is unavailable. Select the command text and use your device’s copy action.',
        );
        return;
      }
      const range = document.createRange();
      range.selectNodeContents(pre);
      selection.removeAllRanges();
      selection.addRange(range);
      announce(
        'Text selected',
        'Command text selected. Use your device’s copy action.',
      );
    };
    button.addEventListener('click', async () => {
      clearTimeout(timer);
      const text = pre.textContent ?? '';
      try {
        if (!navigator.clipboard?.writeText) {
          select();
          return;
        }
        await navigator.clipboard.writeText(text);
        announce('Copied', 'Command copied.');
        timer = setTimeout(() => {
          button.textContent = 'Copy';
          if (feedback) feedback.textContent = '';
        }, 1600);
      } catch {
        select();
      }
    });
  });
}
