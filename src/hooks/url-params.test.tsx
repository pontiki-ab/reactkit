import { act, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { readChoice, useChoiceParam, useUrlParam, withParam } from './url-params.js';

describe('readChoice', () => {
  it('drops a value the list does not allow', () => {
    const allowed = ['received', 'unread', 'all'];
    expect(readChoice(new URLSearchParams('show=unread'), 'show', allowed)).toBe('unread');
    expect(readChoice(new URLSearchParams('show=x'), 'show', allowed)).toBeUndefined();
    expect(readChoice(new URLSearchParams('show=toString'), 'show', allowed)).toBeUndefined();
  });
});

describe('withParam', () => {
  it('sets one parameter and removes it for an empty value', () => {
    const next = withParam(new URLSearchParams('address=anna@example.test'), 'show', 'unread');
    expect(next.toString()).toBe('address=anna%40example.test&show=unread');
    expect(withParam(next, 'address', '').toString()).toBe('show=unread');
  });
});

function at(url: string) {
  return function Router({ children }: { children: ReactNode }) {
    return <MemoryRouter initialEntries={[url]}>{children}</MemoryRouter>;
  };
}

describe('useUrlParam', () => {
  it('reads and writes one parameter and keeps the others', () => {
    const { result } = renderHook(() => [useUrlParam('q'), useLocation().search] as const, {
      wrapper: at('/banks?q=seb&page=2'),
    });
    expect(result.current[0][0]).toBe('seb');

    act(() => result.current[0][1]('nordea'));
    expect(result.current[1]).toBe('?q=nordea&page=2');

    act(() => result.current[0][1](''));
    expect(result.current[0][0]).toBe('');
    expect(result.current[1]).toBe('?page=2');
  });
});

describe('useChoiceParam', () => {
  const shows = ['received', 'unread', 'all'] as const;

  it('falls back for a value the list does not allow and drops the fallback from the address', () => {
    const { result } = renderHook(
      () => [useChoiceParam('show', shows, 'received'), useLocation().search] as const,
      { wrapper: at('/mail?show=x') },
    );
    expect(result.current[0][0]).toBe('received');

    act(() => result.current[0][1]('unread'));
    expect(result.current[0][0]).toBe('unread');
    expect(result.current[1]).toBe('?show=unread');

    act(() => result.current[0][1]('received'));
    expect(result.current[1]).toBe('');
  });
});
