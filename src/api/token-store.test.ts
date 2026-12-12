import { describe, expect, it, vi } from 'vitest';
import { createTokenStore } from './token-store.js';

describe('createTokenStore', () => {
  it('keeps the token under its key and tells each subscriber about a change', () => {
    const store = createTokenStore('shop.sessionToken');
    const listener = vi.fn();
    const unsubscribe = store.subscribe(listener);

    store.setToken('abc');
    expect(localStorage.getItem('shop.sessionToken')).toBe('abc');
    expect(store.getToken()).toBe('abc');

    store.clearToken();
    expect(store.getToken()).toBeNull();
    expect(listener).toHaveBeenCalledTimes(2);

    unsubscribe();
    store.setToken('def');
    expect(listener).toHaveBeenCalledTimes(2);
  });
});
