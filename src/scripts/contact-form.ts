import { parseLocale } from '../i18n/routes';
import { messages } from '../i18n/messages';
const initialized = new WeakSet<HTMLFormElement>();
type ContactField = HTMLInputElement | HTMLTextAreaElement;

function visibleFields(form: HTMLFormElement): ContactField[] {
  return Array.from(
    form.querySelectorAll<ContactField>('input[required], textarea[required]'),
  );
}

function updateFieldError(
  form: HTMLFormElement,
  field: ContactField,
  show: boolean,
): boolean {
  // Whitespace alone is not a message or a name, even though HTML required accepts it.
  const copy = messages(parseLocale(form.ownerDocument.documentElement.lang));
  field.setCustomValidity('');
  if (!field.value.trim()) field.setCustomValidity(copy.required);
  else if (field.validity.typeMismatch) field.setCustomValidity(copy.email);
  const valid = field.validity.valid;
  if (show) {
    field.setAttribute('aria-invalid', valid ? 'false' : 'true');
    const error = form.querySelector<HTMLElement>(
      `[data-field-error="${field.name}"]`,
    );
    if (error) error.textContent = valid ? '' : field.validationMessage;
  }
  return valid;
}

function snapshot(data: FormData): string {
  return JSON.stringify(
    Array.from(data.entries(), ([key, value]) => [key, String(value)]),
  );
}

export function initContactForms(): void {
  const copy = messages(parseLocale(document.documentElement.lang));
  document
    .querySelectorAll<HTMLFormElement>('[data-contact-form]')
    .forEach((form) => {
      if (initialized.has(form)) return;
      const submit = form.querySelector<HTMLButtonElement>('.form__submit');
      const status = form.querySelector<HTMLElement>('.form__status');
      if (!submit || !status) return;
      initialized.add(form);
      let pending = false;
      let attempted = false;
      const originalLabel =
        submit.textContent ??
        (document.documentElement.lang === 'pl'
          ? 'Wyślij wiadomość'
          : 'Send Message');
      const support = form.dataset.supportEmail || 'support@therushb.com';
      const setStatus = (
        message: string,
        state: 'idle' | 'submitting' | 'success' | 'error',
      ) => {
        form.dataset.state = state;
        status.className = `form__status${state === 'success' ? ' is-ok' : state === 'error' ? ' is-error' : ''}`;
        status.textContent = message;
      };
      const syncSubmit = () => {
        if (submit.disabled !== pending) submit.disabled = pending;
        const label = pending ? copy.sending : originalLabel;
        // A change event may run between pointerdown and click. Replacing even
        // identical button text at that point cancels the click in WebKit.
        if (submit.textContent !== label) submit.textContent = label;
        const busy = String(pending);
        if (form.getAttribute('aria-busy') !== busy)
          form.setAttribute('aria-busy', busy);
      };
      form.addEventListener(
        'invalid',
        (event) => {
          attempted = true;
          if (
            event.target instanceof HTMLInputElement ||
            event.target instanceof HTMLTextAreaElement
          ) {
            updateFieldError(form, event.target, true);
          }
        },
        true,
      );
      const onEdit = (event: Event) => {
        if (
          (event.target instanceof HTMLInputElement ||
            event.target instanceof HTMLTextAreaElement) &&
          event.target.required
        ) {
          updateFieldError(
            form,
            event.target,
            attempted || event.target.getAttribute('aria-invalid') === 'true',
          );
        }
        syncSubmit();
      };
      form.addEventListener('input', onEdit);
      form.addEventListener('change', onEdit);
      form.addEventListener('focusout', (event) => {
        if (
          event.target instanceof HTMLInputElement ||
          event.target instanceof HTMLTextAreaElement
        ) {
          if (event.target.required) updateFieldError(form, event.target, true);
        }
      });
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (pending) return;
        attempted = true;
        const fields = visibleFields(form);
        const valid = fields
          .map((field) => updateFieldError(form, field, true))
          .every(Boolean);
        if (!valid) {
          setStatus(copy.checkFields, 'error');
          fields.find((field) => !field.validity.valid)?.focus();
          form.reportValidity();
          return;
        }
        pending = true;
        syncSubmit();
        setStatus(copy.sending, 'submitting');
        const payload = new FormData(form);
        const submittedSnapshot = snapshot(payload);
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 15_000);
        try {
          const response = await fetch(form.action, {
            method: 'POST',
            body: payload,
            headers: { Accept: 'application/json' },
            signal: controller.signal,
          });
          if (!response.ok)
            throw new Error('The message could not be delivered.');
          const unchanged = snapshot(new FormData(form)) === submittedSnapshot;
          if (unchanged) {
            form.reset();
            attempted = false;
            fields.forEach((field) => {
              field.setCustomValidity('');
              field.removeAttribute('aria-invalid');
              const error = form.querySelector<HTMLElement>(
                `[data-field-error="${field.name}"]`,
              );
              if (error) error.textContent = '';
            });
          }
          setStatus(unchanged ? copy.sent : copy.sentEdited, 'success');
        } catch (error) {
          const timedOut =
            error instanceof DOMException && error.name === 'AbortError';
          setStatus(
            `${timedOut ? copy.timeout : copy.sendError} ${copy.retained} ${support}.`,
            'error',
          );
        } finally {
          window.clearTimeout(timeout);
          pending = false;
          syncSubmit();
        }
      });
      // Keep native constraint validation and an enabled submit button for autofill,
      // keyboard submission, script failure, and visitors without JavaScript.
      syncSubmit();
    });
}
