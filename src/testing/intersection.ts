import { act, waitFor } from '@testing-library/react';
import { expect, vi } from 'vitest';

// stubIntersectionObserver replaces IntersectionObserver, which jsdom lacks. scrollIntoView waits
// until an element is observed, because React runs effects after the DOM changes, then reports it as
// visible.
export function stubIntersectionObserver() {
  const callbacks = new Set<IntersectionObserverCallback>();
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(private callback: IntersectionObserverCallback) {}
      observe() {
        callbacks.add(this.callback);
      }
      disconnect() {
        callbacks.delete(this.callback);
      }
    },
  );
  return {
    async scrollIntoView() {
      await waitFor(() => expect(callbacks.size).toBeGreaterThan(0));
      const entries = [{ isIntersecting: true }] as IntersectionObserverEntry[];
      await act(async () => {
        for (const callback of callbacks) callback(entries, {} as IntersectionObserver);
      });
    },
  };
}
