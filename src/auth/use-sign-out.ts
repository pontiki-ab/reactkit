'use client';

import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import type { TokenStore } from '../api/token-store.js';
import { disableGoogleAutoSelect } from './google.js';

// useSignOut ends the session at the API, forgets the token, stops Google from signing the browser in
// again by itself, and opens the login page. A failed call at the API does not keep the person signed in.
export function useSignOut(tokens: TokenStore, endSession: () => Promise<unknown>): () => void {
  const navigate = useNavigate();
  return useCallback(() => {
    endSession()
      .catch(() => undefined)
      .finally(() => {
        tokens.clearToken();
        disableGoogleAutoSelect();
        navigate('/login', { replace: true });
      });
  }, [tokens, endSession, navigate]);
}
