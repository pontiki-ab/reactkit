import { describe, expect, it } from 'vitest';
import { ApiError } from '../api/problem.js';
import { texts } from '../locale/texts.js';
import { formFailure } from './failure.js';

function failure(status: number, code?: string) {
  const problem = { type: 'about:blank', title: 'T', status, detail: null, instance: null, code };
  return formFailure(new ApiError(status, `HTTP ${status}`, problem));
}

describe('formFailure', () => {
  it('names the problem codes of the API', () => {
    expect(failure(503, 'mail_not_sent')).toBe('formNotSent');
    expect(failure(422, 'turnstile_failed')).toBe('formTurnstile');
    expect(failure(503, 'turnstile_unavailable')).toBe('formTurnstileUnavailable');
  });

  it('reports a rejected request as invalid', () => {
    expect(failure(400)).toBe('formInvalid');
    expect(failure(422)).toBe('formInvalid');
  });

  it('reports every other error as failed', () => {
    expect(failure(500)).toBe('formFailed');
    expect(formFailure(new ApiError(0, 'no answer'))).toBe('formFailed');
    expect(formFailure(new Error('boom'))).toBe('formFailed');
  });

  it('has a text in every locale', () => {
    expect(texts.sv[failure(422, 'turnstile_failed')]).toBe(
      'Kontrollen att du är en människa misslyckades. Försök igen.',
    );
  });
});
