import { http } from 'msw';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createClient } from '../api/client.js';
import { noContent } from './respond.js';
import { startMocks, type MockNetwork } from './start.js';

const tokens = createClient({
  baseUrl: 'https://api.example.test/api',
  auth: 'bearer',
  tokenKey: 'app.sessionToken',
});
const handlers = [http.get('https://api.example.test/api/v1/me', () => noContent())];

function fakeNetwork() {
  return { configure: vi.fn(), enable: vi.fn(async () => {}) } satisfies MockNetwork;
}

describe('startMocks', () => {
  afterEach(() => window.history.replaceState(null, '', '/'));

  it('answers from the handlers and signs in with a mock token', async () => {
    const network = fakeNetwork();

    await startMocks({ network, handlers, tokens });

    expect(network.configure).toHaveBeenCalledWith({ handlers });
    expect(network.enable).toHaveBeenCalled();
    expect(localStorage.getItem('app.sessionToken')).toBe('mock-token');
  });

  it('keeps a stored token', async () => {
    localStorage.setItem('app.sessionToken', 'real-token');

    await startMocks({ network: fakeNetwork(), handlers, tokens });

    expect(localStorage.getItem('app.sessionToken')).toBe('real-token');
  });

  it('stays signed out on a path in keepPaths', async () => {
    window.history.replaceState(null, '', '/login');

    await startMocks({
      network: fakeNetwork(),
      handlers,
      tokens,
      keepPaths: ['/login'],
    });

    expect(localStorage.getItem('app.sessionToken')).toBeNull();
  });
});
