import { cleanup } from '@testing-library/react';
import { afterEach, beforeAll, beforeEach, vi } from 'vitest';
import type { ActionIcons } from '../components/action-icon.js';
import { mockFetch, problemResponse } from './fetch.js';
import { FakeXhr } from './xhr.js';

export interface SetupDomOptions {
  // tokenKey is the localStorage key of the session token. Each test starts signed in with the token
  // test-token.
  tokenKey?: string;
  // actionIcons is the map of the app's ActionIconsProvider. A test renders a page without the
  // provider, and ActionIcon then still finds the app's own actions.
  actionIcons?: ActionIcons;
}

// setupDom prepares jsdom for the tests of an app. Call it once in the setup file of vitest. A test
// file with the node environment has no window, so setupDom does nothing there.
export function setupDom({ tokenKey, actionIcons }: SetupDomOptions = {}) {
  if (typeof window === 'undefined') return;
  bridgeStorage();
  stubBrowserApis();

  if (actionIcons) {
    // ACTION_ICONS is the default of the provider context. The import waits for this option, because
    // it loads lucide-react, an optional peer.
    beforeAll(async () => {
      const { ACTION_ICONS } = await import('../components/action-icon.js');
      Object.assign(ACTION_ICONS, actionIcons);
    });
  }

  beforeEach(() => {
    if (tokenKey) localStorage.setItem(tokenKey, 'test-token');
    // Without a stub, a page calls the live API, and its 401 sends the next test to the login page.
    // A test that stubs fetch itself replaces this one.
    mockFetch().mockImplementation(async () => problemResponse(404, 'No stub.'));
  });

  // testing-library cleans up by itself only when vitest globals are on.
  afterEach(() => {
    cleanup();
    FakeXhr.reset();
    localStorage.clear();
    sessionStorage.clear();
    vi.useRealTimers();
  });
}

type StorageHost = { window: Record<'localStorage' | 'sessionStorage', Storage> };

// vitest 5 copies properties onto globalThis from a fixed key list plus the own property names of the
// window. jsdom defines localStorage and sessionStorage on Window.prototype, so both arrive
// undefined. This takes them from the jsdom instance that vitest exposes as globalThis.jsdom.
function bridgeStorage() {
  const dom = (globalThis as { jsdom?: StorageHost }).jsdom;
  if (!dom) return;
  for (const key of ['localStorage', 'sessionStorage'] as const) {
    if (typeof globalThis[key] !== 'undefined') continue;
    Object.defineProperty(globalThis, key, {
      value: dom.window[key],
      configurable: true,
      writable: true,
    });
  }
}

// jsdom lacks these browser APIs. The sidebar and the theme ask matchMedia for the phone width and
// dark mode. The Radix menus and the charts measure through ResizeObserver. The Radix select and the
// cmdk list call the pointer capture methods and scrollIntoView on open. A page shows a downloaded
// image through an object URL.
function stubBrowserApis() {
  window.matchMedia ??= (query: string) =>
    ({
      matches: false,
      media: query,
      onchange: null,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => false,
    }) as MediaQueryList;

  window.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };

  Element.prototype.hasPointerCapture ??= () => false;
  Element.prototype.releasePointerCapture ??= () => {};
  Element.prototype.scrollIntoView ??= () => {};

  // Always replace them. Vitest adds its own pair that reads jsdom internals, and jsdom 31.3 moved those, so
  // URL.createObjectURL(new Blob()) throws.
  let objectUrls = 0;
  URL.createObjectURL = () => `blob:test/${++objectUrls}`;
  URL.revokeObjectURL = () => undefined;
}
