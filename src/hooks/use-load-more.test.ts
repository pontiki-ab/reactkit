import { describe, expect, it, vi } from 'vitest';
import { act, renderHook, waitFor } from '@testing-library/react';
import { useLoadMore, type Page } from './use-load-more.js';

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((r) => (resolve = r));
  return { promise, resolve };
}

describe('useLoadMore', () => {
  it('drops a next page that arrives after the first page was loaded again', async () => {
    const nextPage = deferred<Page<string>>();
    const load = (filter: string, offset: number) =>
      offset === 0 ? Promise.resolve({ items: [`${filter}-1`], total: 2 }) : nextPage.promise;
    const { result, rerender } = renderHook(
      ({ filter }: { filter: string }) =>
        useLoadMore(
          (offset) => load(filter, offset),
          [filter],
          (s) => s,
        ),
      { initialProps: { filter: 'new' } },
    );
    await waitFor(() => expect(result.current.data?.items).toEqual(['new-1']));

    act(() => result.current.more());
    rerender({ filter: 'ignored' });
    await waitFor(() => expect(result.current.data?.items).toEqual(['ignored-1']));
    await act(async () => nextPage.resolve({ items: ['new-2'], total: 2 }));

    expect(result.current.data?.items).toEqual(['ignored-1']);
  });

  it('starts no next page while the first page of new deps loads', async () => {
    const team = deferred<Page<string>>();
    const load = vi.fn((filter: string, offset: number) =>
      filter === 'team' && offset === 0
        ? team.promise
        : Promise.resolve({ items: [`${filter}-${offset}`], total: 3 }),
    );
    const { result, rerender } = renderHook(
      ({ filter }: { filter: string }) =>
        useLoadMore(
          (offset) => load(filter, offset),
          [filter],
          (s) => s,
        ),
      { initialProps: { filter: 'all' } },
    );
    await waitFor(() => expect(result.current.hasMore).toBe(true));

    rerender({ filter: 'team' });
    await waitFor(() => expect(result.current.loading).toBe(true));
    expect(result.current.hasMore).toBe(false);
    act(() => result.current.more());
    expect(load.mock.calls.filter(([, offset]) => offset > 0)).toEqual([]);

    await act(async () => team.resolve({ items: ['team-0'], total: 3 }));
    expect(result.current.data?.items).toEqual(['team-0']);
    expect(result.current.hasMore).toBe(true);
    await act(async () => result.current.more());
    expect(load).toHaveBeenLastCalledWith('team', 1);
    expect(result.current.data?.items).toEqual(['team-0', 'team-1']);
  });

  it('drops a row the list holds and asks for the next page after every row the API sent', async () => {
    const pages: Record<number, Page<string>> = {
      0: { items: ['e5', 'e4'], total: 5 },
      2: { items: ['e4', 'e3'], total: 6 },
      4: { items: ['e2', 'e1'], total: 6 },
      6: { items: [], total: 6 },
    };
    const load = vi.fn((offset: number) => Promise.resolve(pages[offset]));
    const { result } = renderHook(() => useLoadMore(load, [], (s) => s));
    await waitFor(() => expect(result.current.hasMore).toBe(true));

    await act(async () => result.current.more());
    expect(result.current.data?.items).toEqual(['e5', 'e4', 'e3']);
    await act(async () => result.current.more());

    expect(load.mock.calls.map(([offset]) => offset)).toEqual([0, 2, 4]);
    expect(result.current.data?.items).toEqual(['e5', 'e4', 'e3', 'e2', 'e1']);
    expect(result.current.hasMore).toBe(false);
  });
});
