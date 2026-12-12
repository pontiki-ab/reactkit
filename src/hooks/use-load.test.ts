import { describe, expect, it, vi } from 'vitest';
import { act, renderHook, waitFor } from '@testing-library/react';
import { useLoad } from './use-load.js';

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>((r) => (resolve = r));
  return { promise, resolve };
}

describe('useLoad', () => {
  it('drops an answer that a newer load superseded', async () => {
    const answers = { old: deferred<string>(), new: deferred<string>() };
    const { result, rerender } = renderHook(
      ({ key }: { key: 'old' | 'new' }) => useLoad(() => answers[key].promise, [key]),
      { initialProps: { key: 'old' } },
    );

    rerender({ key: 'new' });
    await act(async () => answers.new.resolve('new'));
    await act(async () => answers.old.resolve('old'));

    expect(result.current.data).toBe('new');
  });

  it('drops the old data after a reload that fails', async () => {
    const load = vi
      .fn<() => Promise<string>>()
      .mockResolvedValueOnce('first')
      .mockRejectedValueOnce(new Error('reload failed'));
    const { result } = renderHook(() => useLoad(load, []));
    await waitFor(() => expect(result.current.data).toBe('first'));

    await act(() => result.current.reload());

    expect(result.current.data).toBeNull();
    expect(result.current.failed).toBe(true);
  });

  it('reports loading while the load of new deps runs and keeps the old data', async () => {
    const answers = { old: deferred<string>(), new: deferred<string>() };
    const { result, rerender } = renderHook(
      ({ key }: { key: 'old' | 'new' }) => useLoad(() => answers[key].promise, [key]),
      { initialProps: { key: 'old' } },
    );
    expect(result.current.loading).toBe(true);
    await act(async () => answers.old.resolve('old'));
    expect(result.current.loading).toBe(false);

    rerender({ key: 'new' });

    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBe('old');
    await act(async () => answers.new.resolve('new'));
    expect(result.current.loading).toBe(false);
    expect(result.current.data).toBe('new');
  });
});

describe('useLoad refresh', () => {
  it('keeps the last data when a refresh fails', async () => {
    const load = vi
      .fn<() => Promise<string>>()
      .mockResolvedValueOnce('first')
      .mockRejectedValueOnce(new Error('poll failed'))
      .mockResolvedValueOnce('third');
    const { result } = renderHook(() => useLoad(load, []));
    await waitFor(() => expect(result.current.data).toBe('first'));

    await act(() => result.current.refresh());

    expect(result.current.data).toBe('first');
    expect(result.current.failed).toBe(false);
    expect(result.current.loading).toBe(false);

    await act(() => result.current.refresh());

    expect(result.current.data).toBe('third');
  });

  it('leaves loading off while a refresh runs', async () => {
    const answer = deferred<string>();
    const load = vi.fn<() => Promise<string>>().mockResolvedValueOnce('first');
    const { result } = renderHook(() => useLoad(load, []));
    await waitFor(() => expect(result.current.data).toBe('first'));
    load.mockReturnValueOnce(answer.promise);

    let refreshed: Promise<string | undefined> = Promise.resolve(undefined);
    act(() => {
      refreshed = result.current.refresh();
    });

    expect(result.current.loading).toBe(false);
    await act(async () => answer.resolve('second'));
    expect(await refreshed).toBe('second');
    expect(result.current.data).toBe('second');
  });
});
