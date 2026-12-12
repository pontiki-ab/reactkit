import { ApiError } from '../api/problem.js';
import type { KitText } from '../locale/texts.js';

// FormFailure is the key of the text in the locale table that tells the visitor what to do. Show it
// with useKitText()[failure].
export type FormFailure = keyof Pick<
  KitText,
  'formNotSent' | 'formTurnstile' | 'formTurnstileUnavailable' | 'formInvalid' | 'formFailed'
>;

// formFailure maps the error of a form submit to its text.
export function formFailure(error: unknown): FormFailure {
  if (error instanceof ApiError) {
    const code = error.problem?.code;
    if (code === 'mail_not_sent') return 'formNotSent';
    if (code === 'turnstile_failed') return 'formTurnstile';
    if (code === 'turnstile_unavailable') return 'formTurnstileUnavailable';
    if (error.status === 400 || error.status === 422) return 'formInvalid';
  }
  return 'formFailed';
}
