'use client';

import { useEffect, useState, type ReactNode } from 'react';

// HydrationMarker sets data-hydrated="true" once React has hydrated the page. The Playwright test of
// testing/playwright waits for it, so a test never clicks a button that has no handler yet.
export function HydrationMarker({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the update after mount is the signal.
    setHydrated(true);
  }, []);

  return (
    <div data-hydrated={hydrated ? 'true' : 'false'} className="contents">
      {children}
    </div>
  );
}
