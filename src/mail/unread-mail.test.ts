import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fakeMailApi } from './mail.fake.js';
import { UNREAD_POLL_MS, unreadMailChanged, useUnreadMailCount } from './unread-mail.js';

describe('useUnreadMailCount', () => {
  beforeEach(() => vi.useFakeTimers());

  it('returns the count of the API', async () => {
    const api = fakeMailApi();
    api.countUnreadEmails.mockResolvedValue(3);
    const { result } = renderHook(() => useUnreadMailCount(api));
    await act(async () => {});

    expect(result.current).toBe(3);
  });

  it('counts again after a minute and stops after the unmount', async () => {
    const api = fakeMailApi();
    const { unmount } = renderHook(() => useUnreadMailCount(api));
    await act(async () => {});
    expect(api.countUnreadEmails).toHaveBeenCalledTimes(1);

    await act(async () => vi.advanceTimersByTimeAsync(UNREAD_POLL_MS));
    expect(api.countUnreadEmails).toHaveBeenCalledTimes(2);

    unmount();
    await act(async () => vi.advanceTimersByTimeAsync(UNREAD_POLL_MS * 3));
    expect(api.countUnreadEmails).toHaveBeenCalledTimes(2);
  });

  it('counts again after unreadMailChanged', async () => {
    const api = fakeMailApi();
    renderHook(() => useUnreadMailCount(api));
    await act(async () => {});

    await act(async () => unreadMailChanged());

    expect(api.countUnreadEmails).toHaveBeenCalledTimes(2);
  });

  it('returns 0 after a failed count and tries again next minute', async () => {
    const api = fakeMailApi();
    api.countUnreadEmails.mockRejectedValue(new Error('down'));
    const { result } = renderHook(() => useUnreadMailCount(api));
    await act(async () => {});
    expect(result.current).toBe(0);

    await act(async () => vi.advanceTimersByTimeAsync(UNREAD_POLL_MS));

    expect(result.current).toBe(0);
    expect(api.countUnreadEmails).toHaveBeenCalledTimes(2);
  });
});
