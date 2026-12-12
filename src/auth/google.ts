import type { Locale } from '../locale/texts.js';

export interface GoogleIdentity {
  accounts: {
    id: {
      initialize(config: {
        client_id: string;
        callback: (response: { credential: string }) => void;
        ux_mode: 'popup';
      }): void;
      renderButton(
        parent: HTMLElement,
        options: {
          type: 'standard';
          theme: 'outline' | 'filled_black';
          size: 'large';
          text: 'signin_with';
          locale: string;
          width: number;
        },
      ): void;
      disableAutoSelect(): void;
    };
  };
}

export interface GoogleOptions {
  // clientId is the ID of the app's Google OAuth client.
  clientId: string;
  // locale sets the language of the button, whatever the browser language.
  locale: Locale;
  // onCredential gets the Google ID token after the person picks an account.
  onCredential: (credential: string) => void;
}

const SCRIPT_URL = 'https://accounts.google.com/gsi/client';

let loading: Promise<GoogleIdentity> | undefined;

// The script sets window.google. reactkit reads it without a global type, so an app keeps its own types.
function windowGoogle(): GoogleIdentity | undefined {
  return (window as { google?: GoogleIdentity }).google;
}

function loadScript(locale: Locale): Promise<GoogleIdentity> {
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${SCRIPT_URL}?hl=${locale}`;
    script.async = true;
    script.onload = () => {
      const google = windowGoogle();
      if (google) resolve(google);
      else reject(new Error(script.src));
    };
    script.onerror = () => {
      loading = undefined;
      reject(new Error(script.src));
    };
    document.head.appendChild(script);
  });
  return loading;
}

// loadGoogle loads the Google Identity Services script once per page and sets up the popup sign-in.
export async function loadGoogle({
  clientId,
  locale,
  onCredential,
}: GoogleOptions): Promise<GoogleIdentity> {
  const google = await loadScript(locale);
  google.accounts.id.initialize({
    client_id: clientId,
    ux_mode: 'popup',
    callback: ({ credential }) => onCredential(credential),
  });
  return google;
}

// disableGoogleAutoSelect stops Google from signing the browser in again by itself after a sign-out.
export function disableGoogleAutoSelect(): void {
  windowGoogle()?.accounts.id.disableAutoSelect();
}
