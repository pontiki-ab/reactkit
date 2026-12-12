'use client';

import { useSyncExternalStore, type ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import type { TokenStore } from '../api/token-store.js';
import { rememberReturnPath } from './return-path.js';

interface RequireTokenProps {
  // tokens is the bearer client of createClient, or any other store of the session token.
  tokens: TokenStore;
  // children default to the Outlet of the route.
  children?: ReactNode;
}

// RequireToken opens /login when no token is stored. The client clears the token on a 401, so the
// same check sends a person whose session ended to /login, and back to this page after sign-in.
export function RequireToken({ tokens, children }: RequireTokenProps) {
  const token = useSyncExternalStore(tokens.subscribe, tokens.getToken);
  const { pathname, search } = useLocation();
  if (token === null) {
    rememberReturnPath(pathname + search);
    return <Navigate to="/login" replace />;
  }
  return children ?? <Outlet />;
}
