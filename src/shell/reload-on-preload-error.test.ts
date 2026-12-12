import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { reloadOnPreloadError } from './reload-on-preload-error.js';

function fire(): Event {
  const event = new Event('vite:preloadError', { cancelable: true });
  window.dispatchEvent(event);
  return event;
}

describe('reloadOnPreloadError', () => {
  const reload = vi.fn();

  beforeAll(() => reloadOnPreloadError('test.reloadedOnPreloadError'));

  beforeEach(() => {
    vi.useFakeTimers();
    sessionStorage.clear();
    reload.mockClear();
    vi.stubGlobal('location', { ...window.location, reload });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('reloads once and stops the error', () => {
    const event = fire();

    expect(reload).toHaveBeenCalledTimes(1);
    expect(event.defaultPrevented).toBe(true);
    expect(sessionStorage.getItem('test.reloadedOnPreloadError')).not.toBeNull();
  });

  it('does not reload a second time within 10 seconds', () => {
    fire();
    vi.advanceTimersByTime(9_000);
    const event = fire();

    expect(reload).toHaveBeenCalledTimes(1);
    expect(event.defaultPrevented).toBe(false);
  });

  it('reloads again after 10 seconds', () => {
    fire();
    vi.advanceTimersByTime(10_000);
    fire();

    expect(reload).toHaveBeenCalledTimes(2);
  });

  it('lets the error through when the storage throws', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    const event = fire();

    expect(reload).not.toHaveBeenCalled();
    expect(event.defaultPrevented).toBe(false);
  });
});
