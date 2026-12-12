export type EventData = Record<string, string | number | boolean>;

declare global {
  interface Window {
    umami?: { track: (name: string, data?: EventData) => void };
  }
}

// trackEvent sends a custom event to Umami. It does nothing while the tracker is not loaded.
export function trackEvent(name: string, data?: EventData): void {
  if (typeof window === 'undefined') return;
  window.umami?.track(name, data);
}
