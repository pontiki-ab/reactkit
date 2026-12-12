import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { usePolling } from './use-polling.js';

const INTERVAL_MS = 3000;

function setVisibility(state: DocumentVisibilityState) {
  Object.defineProperty(document, 'visibilityState', { value: state, configurable: true });
  document.dispatchEvent(new Event('visibilitychange'));
}

describe('usePolling', () => {
  afterEach(() => {
    vi.useRealTimers();
    setVisibility('visible');
  });

  it('polls every interval while active and stops when inactive', () => {
    vi.useFakeTimers();
    const poll = vi.fn();
    const { rerender } = renderHook(({ active }) => usePolling(poll, INTERVAL_MS, active), {
      initialProps: { active: true },
    });

    act(() => vi.advanceTimersByTime(INTERVAL_MS * 2));
    expect(poll).toHaveBeenCalledTimes(2);

    rerender({ active: false });
    act(() => vi.advanceTimersByTime(INTERVAL_MS * 2));
    expect(poll).toHaveBeenCalledTimes(2);
  });

  it('pauses while the tab is hidden and returns the time of the latest tick', () => {
    vi.useFakeTimers({ now: 0 });
    const poll = vi.fn();
    const { result } = renderHook(() => usePolling(poll, INTERVAL_MS));

    act(() => setVisibility('hidden'));
    act(() => vi.advanceTimersByTime(INTERVAL_MS * 3));
    expect(poll).not.toHaveBeenCalled();

    act(() => setVisibility('visible'));
    act(() => vi.advanceTimersByTime(INTERVAL_MS));
    expect(poll).toHaveBeenCalledTimes(1);
    expect(result.current).toBe(INTERVAL_MS * 4);
  });
});
