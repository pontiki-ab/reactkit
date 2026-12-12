import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useBelowWidth, useIsMobile, useIsTouch } from './use-media-query.js';

// stubMedia answers each media query from matches, and change() tells the listeners that it changed.
function stubMedia(matches: (query: string) => boolean) {
  const listeners = new Set<() => void>();
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query) =>
      ({
        matches: matches(query),
        media: query,
        addEventListener: (_: string, listener: () => void) => listeners.add(listener),
        removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
      }) as unknown as MediaQueryList,
  );
  return { change: () => listeners.forEach((listener) => listener()) };
}

describe('media query hooks', () => {
  afterEach(() => vi.restoreAllMocks());

  it('asks for a width one pixel below the limit', () => {
    stubMedia((query) => query === '(max-width: 1023px)');

    expect(renderHook(() => useBelowWidth(1024)).result.current).toBe(true);
    expect(renderHook(() => useIsMobile()).result.current).toBe(false);
  });

  it('follows a change of the media query', () => {
    let narrow = false;
    const media = stubMedia(() => narrow);
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);

    narrow = true;
    act(() => media.change());

    expect(result.current).toBe(true);
  });

  it('reports a finger as a coarse pointer', () => {
    stubMedia((query) => query === '(pointer: coarse)');

    expect(renderHook(() => useIsTouch()).result.current).toBe(true);
  });
});
