'use client';

import { createContext, useContext, type ReactNode } from 'react';

export interface SessionKit<T> {
  SessionProvider: (props: { value: T; children: ReactNode }) => ReactNode;
  useSession: () => T;
}

// createSession makes a context for the app's own session type, such as the signed-in user and
// signOut. useSession throws outside the provider, so a page never runs with a missing session.
export function createSession<T>(): SessionKit<T> {
  const Context = createContext<T | null>(null);

  function SessionProvider({ value, children }: { value: T; children: ReactNode }) {
    return <Context.Provider value={value}>{children}</Context.Provider>;
  }

  function useSession(): T {
    const session = useContext(Context);
    if (session === null) throw new Error('useSession needs a SessionProvider');
    return session;
  }

  return { SessionProvider, useSession };
}
