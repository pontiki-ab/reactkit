import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { setTheme, useTheme } from './theme.js';

const KEY = 'test.theme';

function Choice() {
  return <span>{useTheme(KEY)}</span>;
}

function stubSystemDark(dark: boolean) {
  const listeners: (() => void)[] = [];
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: dark,
    media: query,
    addEventListener: (_: string, listener: () => void) => listeners.push(listener),
    removeEventListener: () => {},
  }));
  return {
    change(next: boolean) {
      dark = next;
      listeners.forEach((listener) => listener());
    },
  };
}

describe('theme store', () => {
  afterEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
    vi.unstubAllGlobals();
  });

  it('starts on system and follows the choice', () => {
    stubSystemDark(false);
    render(<Choice />);
    expect(screen.getByText('system')).toBeTruthy();

    act(() => setTheme(KEY, 'dark'));

    expect(screen.getByText('dark')).toBeTruthy();
    expect(localStorage.getItem(KEY)).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    act(() => setTheme(KEY, 'system'));

    expect(localStorage.getItem(KEY)).toBeNull();
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('follows the system theme while the choice is system', () => {
    const system = stubSystemDark(false);
    render(<Choice />);

    system.change(true);

    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });
});
