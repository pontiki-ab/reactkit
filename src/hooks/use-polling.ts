'use client';

import { useEffect, useEffectEvent, useState, useSyncExternalStore } from 'react';

function subscribeVisibility(onChange: () => void) {
  document.addEventListener('visibilitychange', onChange);
  return () => document.removeEventListener('visibilitychange', onChange);
}

// usePolling calls poll every intervalMs while active is true and the tab is visible. It returns the
// time of its latest tick, so a caller can tell how long the work has run.
export function usePolling(poll: () => void, intervalMs: number, active = true): number {
  const [now, setNow] = useState(() => Date.now());
  const visible = useSyncExternalStore(
    subscribeVisibility,
    () => document.visibilityState === 'visible',
    () => true,
  );
  const onTick = useEffectEvent(() => {
    setNow(Date.now());
    poll();
  });

  useEffect(() => {
    if (!active || !visible) return;
    const id = setInterval(() => onTick(), intervalMs);
    return () => clearInterval(id);
  }, [active, visible, intervalMs]);

  return now;
}
