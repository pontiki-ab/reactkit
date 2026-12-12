import { act, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { createClient } from '../api/client.js';
import { RequireToken } from './require-token.js';
import { takeReturnPath } from './return-path.js';

const tokens = createClient({ baseUrl: '', auth: 'bearer', tokenKey: 'test.token' });

function renderGate(path: string) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/login" element={<p>Login page</p>} />
        <Route element={<RequireToken tokens={tokens} />}>
          <Route path="/orders" element={<p>Orders</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe('RequireToken', () => {
  afterEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('shows the page while a token is stored', () => {
    tokens.setToken('x');
    renderGate('/orders');

    expect(screen.getByText('Orders')).toBeTruthy();
  });

  it('opens the login page without a token and remembers the page', () => {
    renderGate('/orders?status=open');

    expect(screen.getByText('Login page')).toBeTruthy();
    expect(takeReturnPath()).toBe('/orders?status=open');
  });

  it('opens the login page when the client clears the token on a 401', () => {
    tokens.setToken('x');
    renderGate('/orders');

    act(() => tokens.clearToken());

    expect(screen.getByText('Login page')).toBeTruthy();
    expect(takeReturnPath()).toBe('/orders');
  });
});
