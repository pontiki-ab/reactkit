const LOOP_WINDOW_MS = 10_000;

// After a deploy, a tab that was open before it asks for a page file that no longer exists. Vite fires
// vite:preloadError when that import fails. A reload fetches the new release. A second failure within
// 10 seconds lets the error through to the ErrorBoundary, so a file that is really missing cannot loop.
// storageKey names the sessionStorage entry that holds the time of the last reload.
export function reloadOnPreloadError(storageKey: string): void {
  window.addEventListener('vite:preloadError', (event) => {
    try {
      const last = Number(sessionStorage.getItem(storageKey));
      if (Date.now() - last < LOOP_WINDOW_MS) return;
      sessionStorage.setItem(storageKey, String(Date.now()));
    } catch {
      return;
    }
    event.preventDefault();
    window.location.reload();
  });
}
