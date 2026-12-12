'use client';

import { useCallback, useSyncExternalStore } from 'react';

export type ThemeChoice = 'light' | 'dark' | 'system';

const DARK_QUERY = '(prefers-color-scheme: dark)';

const listeners = new Set<() => void>();

// The app's public/theme.js reads the same storage key before the first paint. The README holds its text.
export function readTheme(storageKey: string): ThemeChoice {
  const value = localStorage.getItem(storageKey);
  return value === 'light' || value === 'dark' ? value : 'system';
}

function applyTheme(storageKey: string) {
  const choice = readTheme(storageKey);
  const dark = choice === 'dark' || (choice === 'system' && window.matchMedia(DARK_QUERY).matches);
  document.documentElement.classList.toggle('dark', dark);
}

// setTheme stores the choice, sets the class dark on <html> and tells every useTheme.
export function setTheme(storageKey: string, choice: ThemeChoice): void {
  if (choice === 'system') localStorage.removeItem(storageKey);
  else localStorage.setItem(storageKey, choice);
  applyTheme(storageKey);
  listeners.forEach((listener) => listener());
}

// useTheme returns the stored choice. While a component uses it, a change of the system theme
// switches the page when the choice is system.
export function useTheme(storageKey: string): ThemeChoice {
  const subscribe = useCallback(
    (listener: () => void) => {
      const media = window.matchMedia(DARK_QUERY);
      const onSystemChange = () => applyTheme(storageKey);
      listeners.add(listener);
      media.addEventListener('change', onSystemChange);
      return () => {
        listeners.delete(listener);
        media.removeEventListener('change', onSystemChange);
      };
    },
    [storageKey],
  );
  return useSyncExternalStore(
    subscribe,
    () => readTheme(storageKey),
    () => 'system',
  );
}
