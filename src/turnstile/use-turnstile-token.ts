'use client';

import { useCallback, useRef, useState } from 'react';
import type { TurnstileInstance } from '@marsidev/react-turnstile';

// useTurnstileToken holds the token of one Turnstile widget. Pass ref, onSuccess, onExpire and onError
// to TurnstileField. token is empty while the widget has none.
export function useTurnstileToken() {
  const ref = useRef<TurnstileInstance | undefined>(undefined);
  const [token, setToken] = useState('');

  const onSuccess = useCallback((newToken: string) => setToken(newToken), []);
  const onExpire = useCallback(() => setToken(''), []);

  // The API spends a token on every check, so the next submit needs a fresh one.
  const spend = useCallback(() => {
    setToken('');
    ref.current?.reset();
  }, []);

  return { ref, token, onSuccess, onExpire, onError: onExpire, spend };
}
