import type { AnyHandler } from 'msw';

// MockNetwork is the network of the msw Vite plugin, which the app imports from virtual:msw.
// reactkit cannot import that module itself, because only the plugin in the app resolves it.
export interface MockNetwork {
  configure(options: { handlers: AnyHandler[] }): void;
  enable(): void | Promise<void>;
}

export interface StartMocksOptions {
  network: MockNetwork;
  handlers: AnyHandler[];
  // tokenKey is the localStorage key of the session token. The mock API takes any token, so a mock
  // run stores one and skips the sign-in.
  tokenKey?: string;
  // keepPaths are the paths that stay signed out, such as /login, so the sign-in page stays
  // reachable.
  keepPaths?: string[];
}

// startMocks answers every API call in the browser from the handlers.
export async function startMocks({
  network,
  handlers,
  tokenKey,
  keepPaths = [],
}: StartMocksOptions) {
  const signIn = tokenKey && !keepPaths.includes(window.location.pathname);
  if (signIn && !localStorage.getItem(tokenKey)) localStorage.setItem(tokenKey, 'mock-token');
  network.configure({ handlers });
  await network.enable();
}
