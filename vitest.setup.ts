import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// testing-library cleans up by itself only when vitest globals are on.
afterEach(cleanup);

// jsdom has no matchMedia, ResizeObserver or scrollIntoView. The sidebar, sonner, the Radix popups
// and cmdk call them.
window.matchMedia ??= (query: string) =>
  ({
    matches: false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }) as unknown as MediaQueryList;

globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

Element.prototype.scrollIntoView ??= () => {};
