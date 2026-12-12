import { describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useAction } from './use-action.js';

describe('useAction', () => {
  it('drops a failure of the work', async () => {
    const { result } = renderHook(() => useAction());
    const onDone = vi.fn();

    await act(() => result.current.run(() => Promise.reject(new Error('work failed')), onDone));

    expect(onDone).not.toHaveBeenCalled();
    expect(result.current.busy).toBe(false);
  });

  it('passes on an error thrown in the success handler', async () => {
    const { result } = renderHook(() => useAction());

    await act(() =>
      expect(
        result.current.run(
          () => Promise.resolve('saved'),
          () => {
            throw new Error('handler failed');
          },
        ),
      ).rejects.toThrow('handler failed'),
    );
    expect(result.current.busy).toBe(false);
  });
});
