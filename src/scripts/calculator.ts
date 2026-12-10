import { parseLocale } from '../i18n/config';
import { messages } from '../i18n/messages';
import {
  estimate,
  formatNumber,
  validateInput,
  type CalculatorInput,
  type InputKey,
} from '../lib/elo';

const initialized = new WeakSet<HTMLFormElement>();
const outputKeys = ['level', 'next', 'diff', 'netwins', 'matches'] as const;

export function initCalculators(): void {
  const locale = parseLocale(document.documentElement.lang);
  const copy = messages(locale);
  document
    .querySelectorAll<HTMLFormElement>('[data-elo-calculator]')
    .forEach((form) => {
      if (initialized.has(form)) return;
      initialized.add(form);
      const errorSummary = form.querySelector<HTMLElement>(
        '[data-calculator-errors]',
      );
      const output = (key: string, value: string) => {
        const element = form.querySelector<HTMLElement>(`[data-out="${key}"]`);
        if (element) element.textContent = value;
      };
      const update = () => {
        const input = {} as CalculatorInput;
        for (const key of [
          'elo',
          'target',
          'wr',
          'perday',
          'gain',
          'loss',
        ] as InputKey[]) {
          const field = form.elements.namedItem(key);
          if (
            !(
              field instanceof HTMLInputElement ||
              field instanceof HTMLSelectElement
            )
          )
            return;
          input[key] =
            field.value.trim() === '' ? Number.NaN : Number(field.value);
        }
        const errors = validateInput(input, locale);
        for (const key of Object.keys(input) as InputKey[]) {
          const field = form.elements.namedItem(key);
          if (
            !(
              field instanceof HTMLInputElement ||
              field instanceof HTMLSelectElement
            )
          )
            continue;
          field.setCustomValidity(errors[key] ?? '');
          field.setAttribute('aria-invalid', errors[key] ? 'true' : 'false');
          const error = form.querySelector<HTMLElement>(
            `[data-field-error="${key}"]`,
          );
          if (error) error.textContent = errors[key] ?? '';
        }
        if (Object.keys(errors).length) {
          for (const key of outputKeys) output(key, '—');
          output('note', copy.correct);
          if (errorSummary)
            errorSummary.textContent = Object.values(errors).join(' ');
          return;
        }
        if (errorSummary) errorSummary.textContent = '';
        const result = estimate(input, locale);
        for (const key of outputKeys) {
          const value = result[key];
          output(key, value === null ? '—' : formatNumber(value, locale));
        }
        output('note', result.note);
      };
      form.addEventListener('input', update);
      form.addEventListener('change', update);
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        update();
        form.reportValidity();
      });
      update();
    });
}
