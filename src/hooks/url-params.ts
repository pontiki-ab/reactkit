'use client';

import { useSearchParams } from 'react-router-dom';

// readChoice keeps only an allowed value, so a hand-edited link cannot send the API a value it refuses.
export function readChoice<T extends string>(
  params: URLSearchParams,
  key: string,
  allowed: readonly T[],
): T | undefined {
  const value = params.get(key);
  return allowed.find((a) => a === value);
}

export function withParam(params: URLSearchParams, key: string, value: string): URLSearchParams {
  const next = new URLSearchParams(params);
  if (value) next.set(key, value);
  else next.delete(key);
  return next;
}

// The setter writes an empty value for the fallback, so the default view keeps a clean address.
export function useChoiceParam<T extends string>(
  key: string,
  allowed: readonly T[],
  fallback: T,
): [T, (value: T) => void] {
  const [params, setParams] = useSearchParams();
  const value = readChoice(params, key, allowed) ?? fallback;
  const set = (next: T) =>
    setParams((prev) => withParam(prev, key, next === fallback ? '' : next), { replace: true });
  return [value, set];
}
