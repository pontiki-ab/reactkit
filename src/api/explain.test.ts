import { describe, expect, it } from 'vitest';
import { explain } from './explain.js';

describe('explain', () => {
  it('explains a status in English by default', () => {
    expect(explain(403)).toBe('You have no access to this.');
    expect(explain(401)).toBe('Your session has ended. Sign in again.');
    expect(explain(0)).toBe('The API is not reachable. Check your connection.');
  });

  it('explains a status in the language of the locale', () => {
    expect(explain(404, 'de')).toBe('Diesen Eintrag gibt es nicht mehr. Lade die Seite neu.');
    expect(explain(404, 'sv')).toBe('Posten finns inte längre. Ladda om sidan.');
  });

  it('calls a 5xx status a server error and another status a failed request', () => {
    expect(explain(502)).toBe('Server error. Try again.');
    expect(explain(418)).toBe('The request failed.');
  });
});
