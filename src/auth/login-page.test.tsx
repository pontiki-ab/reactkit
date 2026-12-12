import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createClient } from '../api/client.js';
import { ApiError } from '../api/problem.js';
import { LocaleProvider } from '../locale/index.js';
import { LoginPage, type LoginPageProps } from './login-page.js';
import { rememberReturnPath } from './return-path.js';

type Callback = (response: { credential: string }) => void;

// The fake stands in for the script of Google. loadGoogle keeps the first google object for the rest of
// the run, so every test shares this one object and reads what it recorded.
const google: {
  callback?: Callback;
  clientId?: string;
  locale?: string;
  accounts: { id: Record<string, unknown> };
} = {
  accounts: {
    id: {
      initialize: (config: { client_id: string; callback: Callback }) => {
        google.clientId = config.client_id;
        google.callback = config.callback;
      },
      renderButton: (parent: HTMLElement, options: { locale: string }) => {
        google.locale = options.locale;
        parent.textContent = 'Google button';
      },
      disableAutoSelect: () => undefined,
    },
  },
};

const tokens = createClient({ baseUrl: '', auth: 'bearer', tokenKey: 'test.token' });

function renderLogin(props: Partial<LoginPageProps> = {}) {
  render(
    <LocaleProvider locale="de">
      <MemoryRouter initialEntries={['/login']}>
        <Routes>
          <Route
            path="/login"
            element={
              <LoginPage
                clientId="client-1"
                tokens={tokens}
                signIn={async () => 'new-token'}
                appName="Shop"
                title="Shop admin"
                footer={<a href="/privacy">Privacy</a>}
                {...props}
              />
            }
          />
          <Route path="/" element={<p>Start page</p>} />
          <Route path="/orders" element={<p>Orders</p>} />
        </Routes>
      </MemoryRouter>
    </LocaleProvider>,
  );
}

async function loadScript() {
  const script = await waitFor(() => {
    const found = document.head.querySelector<HTMLScriptElement>('script[src*="gsi/client"]');
    if (!found) throw new Error('no script yet');
    return found;
  });
  script.onload?.(new Event('load'));
  await screen.findByText('Google button');
  return script;
}

describe('LoginPage', () => {
  beforeEach(() => vi.stubGlobal('google', google));

  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    vi.unstubAllGlobals();
  });

  it('renders the Google button in the locale and signs in with the ID token', async () => {
    const signIn = vi.fn(async () => 'new-token');
    renderLogin({ signIn });
    expect(screen.getByRole('heading', { name: 'Shop admin' })).toBeTruthy();
    expect(screen.getByText('Melde dich mit deinem Google-Konto an.')).toBeTruthy();
    expect(screen.getByRole('link', { name: 'Privacy' })).toBeTruthy();
    const script = await loadScript();
    expect(script.src).toContain('hl=de');
    expect(google.locale).toBe('de');
    expect(google.clientId).toBe('client-1');
    expect(document.title).toBe('Anmelden - Shop');

    google.callback?.({ credential: 'id-token' });

    expect(await screen.findByText('Start page')).toBeTruthy();
    expect(signIn).toHaveBeenCalledWith('id-token');
    expect(tokens.getToken()).toBe('new-token');
  });

  it('opens the remembered page after sign-in', async () => {
    rememberReturnPath('/orders');
    renderLogin();
    await loadScript();

    google.callback?.({ credential: 'id-token' });

    expect(await screen.findByText('Orders')).toBeTruthy();
  });

  it('shows the text of the app for a refusal', async () => {
    renderLogin({
      signIn: () => Promise.reject(new ApiError(403, 'Forbidden')),
      refusalText: (e) =>
        e instanceof ApiError && e.status === 403 ? 'Not on the list.' : undefined,
    });
    await loadScript();

    google.callback?.({ credential: 'id-token' });

    expect((await screen.findByRole('alert')).textContent).toBe('Not on the list.');
    expect(tokens.getToken()).toBeNull();
  });

  it('shows the error text, or the default text for an error that is not an ApiError', async () => {
    renderLogin({ signIn: () => Promise.reject(new ApiError(500, 'Serverfehler.')) });
    await loadScript();

    google.callback?.({ credential: 'id-token' });
    expect((await screen.findByRole('alert')).textContent).toBe('Serverfehler.');
  });

  it('shows the default text when signIn fails without an ApiError', async () => {
    renderLogin({ signIn: () => Promise.reject(new Error('boom')) });
    await loadScript();

    google.callback?.({ credential: 'id-token' });
    expect((await screen.findByRole('alert')).textContent).toBe(
      'Die Anmeldung ist fehlgeschlagen. Versuch es noch einmal.',
    );
  });

  it('opens the start page when a token is stored', () => {
    tokens.setToken('x');
    renderLogin();

    expect(screen.getByText('Start page')).toBeTruthy();
  });
});
