import type { AnyHandler } from 'msw';
import type { TokenStore } from '../api/token-store.js';

// MockNetwork is the network of the msw Vite plugin, which the app imports from virtual:msw.
// reactkit cannot import that module itself, because only the plugin in the app resolves it.
export interface MockNetwork {
  configure(options: { handlers: AnyHandler[] }): void;
  enable(): void | Promise<void>;
}

export interface StartMocksOptions {
  network: MockNetwork;
  handlers: AnyHandler[];
  // tokens is the bearer client of the app. The mock API takes any token, so a mock run stores one
  // and skips the sign-in.
  tokens?: Pick<TokenStore, 'getToken' | 'setToken'>;
  // keepPaths are the paths that stay signed out, such as /login, so the sign-in page stays
  // reachable.
  keepPaths?: string[];
}

// startMocks answers every API call in the browser from the handlers.
export async function startMocks({ network, handlers, tokens, keepPaths = [] }: StartMocksOptions) {
  const signIn = tokens && !keepPaths.includes(window.location.pathname);
  if (signIn && !tokens.getToken()) tokens.setToken('mock-token');
  network.configure({ handlers });
  await network.enable();
}
