'use client';

import { useEffect } from 'react';

// usePageTitle names the page and the app in the browser tab, and the app alone on unmount. A null
// page leaves the title alone, for a page that still loads its name.
export function usePageTitle(page: string | null, appName: string) {
  useEffect(() => {
    if (!page) return;
    document.title = page === appName ? appName : `${page} - ${appName}`;
    return () => {
      document.title = appName;
    };
  }, [page, appName]);
}
