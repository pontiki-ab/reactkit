import { afterEach, describe, expect, it, vi } from 'vitest';
import { trackEvent } from './track-event.js';

afterEach(() => {
  delete window.umami;
});

describe('trackEvent', () => {
  it('sends the event to the tracker', () => {
    const track = vi.fn();
    window.umami = { track };
    trackEvent('visit-provider', { provider: 'avida' });
    expect(track).toHaveBeenCalledWith('visit-provider', { provider: 'avida' });
  });

  it('does nothing while the tracker is not loaded', () => {
    expect(() => trackEvent('visit-provider')).not.toThrow();
  });
});
