'use client';

import { useCallback, useSyncExternalStore } from 'react';

// 768 px is Tailwind's md breakpoint, where the sidebar turns into a sheet.
const MOBILE_WIDTH_PX = 768;

// The server render and the first hydration report false, because the server knows no screen.
function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', onChange);
      return () => media.removeEventListener('change', onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function useBelowWidth(widthPx: number): boolean {
  return useMediaQuery(`(max-width: ${widthPx - 1}px)`);
}

export function useIsMobile(): boolean {
  return useBelowWidth(MOBILE_WIDTH_PX);
}

// The media query is more reliable than touch events, which Chrome also turns on for a desktop.
export function useIsTouch(): boolean {
  return useMediaQuery('(pointer: coarse)');
}
