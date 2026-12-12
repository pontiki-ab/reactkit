'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type DependencyList,
  type Dispatch,
  type SetStateAction,
} from 'react';

export interface Loaded<T> {
  data: T | null;
  failed: boolean;
  // loading is true while the latest load runs. data then still holds the answer of the old deps.
  loading: boolean;
  reload: () => Promise<T | undefined>;
  setData: Dispatch<SetStateAction<T | null>>;
}

// useLoad runs load on mount and whenever deps change. The client already shows the error, so a
// failure sets failed. It also drops the old data, because that data belongs to the old deps. An
// answer that a newer load superseded is dropped, and reload then resolves with undefined.
export function useLoad<T>(load: () => Promise<T>, deps: DependencyList): Loaded<T> {
  const [data, setData] = useState<T | null>(null);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  // The caller's deps decide when load changes. The lint rule checks them at each call site.
  // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/use-memo
  const stableLoad = useCallback(load, deps);
  const latest = useRef(0);

  const reload = useCallback(() => {
    const call = ++latest.current;
    setLoading(true);
    return stableLoad().then(
      (value) => {
        if (call !== latest.current) return undefined;
        setData(value);
        setFailed(false);
        setLoading(false);
        return value;
      },
      () => {
        if (call !== latest.current) return undefined;
        setData(null);
        setFailed(true);
        setLoading(false);
        return undefined;
      },
    );
  }, [stableLoad]);

  useEffect(() => {
    // reload sets loading at once, so no caller takes the old data for the answer of the new deps.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void reload();
  }, [reload]);

  return { data, failed, loading, reload, setData };
}
