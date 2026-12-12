import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { createClient } from '../api/client.js';
import { useSignOut } from './use-sign-out.js';

const tokens = createClient({ baseUrl: '', auth: 'bearer', tokenKey: 'test.token' });

function SignOutButton({ endSession }: { endSession: () => Promise<unknown> }) {
  return <button onClick={useSignOut(tokens, endSession)}>Sign out</button>;
}

function renderButton(endSession: () => Promise<unknown>) {
  render(
    <MemoryRouter initialEntries={['/orders']}>
      <Routes>
        <Route path="/login" element={<p>Login page</p>} />
        <Route path="/orders" element={<SignOutButton endSession={endSession} />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('useSignOut', () => {
  afterEach(() => {
    localStorage.clear();
    vi.unstubAllGlobals();
  });

  it.each([
    ['ends the session', () => Promise.resolve()],
    ['signs out also when the API call fails', () => Promise.reject(new Error('offline'))],
  ])('%s, forgets the token, stops the auto sign-in and opens the login page', async (_, end) => {
    const disableAutoSelect = vi.fn();
    vi.stubGlobal('google', { accounts: { id: { disableAutoSelect } } });
    tokens.setToken('x');
    const endSession = vi.fn(end);
    renderButton(endSession);

    fireEvent.click(screen.getByRole('button', { name: 'Sign out' }));

    expect(await screen.findByText('Login page')).toBeTruthy();
    expect(endSession).toHaveBeenCalledTimes(1);
    expect(tokens.getToken()).toBeNull();
    expect(disableAutoSelect).toHaveBeenCalledTimes(1);
  });
});
