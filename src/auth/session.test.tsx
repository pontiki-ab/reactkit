import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { createSession } from './session.js';

const { SessionProvider, useSession } = createSession<{ name: string }>();

function Name() {
  return <span>{useSession().name}</span>;
}

describe('createSession', () => {
  it('gives the session to a component inside the provider', () => {
    render(
      <SessionProvider value={{ name: 'Anna Schmidt' }}>
        <Name />
      </SessionProvider>,
    );
    expect(screen.getByText('Anna Schmidt')).toBeTruthy();
  });

  it('throws outside the provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(<Name />)).toThrow('useSession needs a SessionProvider');
    vi.restoreAllMocks();
  });
});
