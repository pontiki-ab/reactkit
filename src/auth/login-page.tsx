'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CircleAlertIcon } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';
import { ApiError } from '../api/problem.js';
import type { TokenStore } from '../api/token-store.js';
import { usePageTitle } from '../hooks/use-page-title.js';
import { useKitText, useLocale } from '../locale/index.js';
import { loadGoogle } from './google.js';
import { takeReturnPath } from './return-path.js';

export interface LoginPageProps {
  // clientId is the ID of the app's Google OAuth client.
  clientId: string;
  // tokens stores the session token that signIn returns.
  tokens: TokenStore;
  // signIn sends the Google ID token to the API and resolves to the session token.
  signIn: (credential: string) => Promise<string>;
  // appName names the app in the browser tab.
  appName: string;
  title: string;
  // subtitle defaults to "Sign in with your Google account." in the language of the LocaleProvider.
  subtitle?: string;
  logo?: ReactNode;
  // refusalText returns the text for a failed signIn, or undefined for the default text.
  refusalText?: (error: unknown) => string | undefined;
  // footer sits below the button, such as a link to the privacy policy.
  footer?: ReactNode;
}

export function LoginPage({
  clientId,
  tokens,
  signIn,
  appName,
  title,
  subtitle,
  logo,
  refusalText,
  footer,
}: LoginPageProps) {
  const navigate = useNavigate();
  const text = useKitText();
  const locale = useLocale();
  const buttonRef = useRef<HTMLDivElement>(null);
  const [refusal, setRefusal] = useState('');
  const [busy, setBusy] = useState(false);
  // Read once: after a sign-in the page renders again with the new token before the navigation lands.
  const [signedIn] = useState(() => tokens.getToken() !== null);
  usePageTitle(text.signIn, appName);
  const dark = document.documentElement.classList.contains('dark');

  // The Google callback reads the props through a ref, so a new signIn function on each render of
  // the app does not render the Google button again.
  const latest = useRef({ signIn, refusalText, tokens, text });
  useEffect(() => {
    latest.current = { signIn, refusalText, tokens, text };
  });

  useEffect(() => {
    let active = true;
    const onCredential = (credential: string) => {
      const { signIn, refusalText, tokens, text } = latest.current;
      setBusy(true);
      setRefusal('');
      signIn(credential)
        .then((token) => {
          tokens.setToken(token);
          navigate(takeReturnPath(), { replace: true });
        })
        .catch((e: unknown) => {
          setBusy(false);
          setRefusal(refusalText?.(e) ?? (e instanceof ApiError ? e.message : text.signInFailed));
        });
    };
    loadGoogle({ clientId, locale, onCredential })
      .then((google) => {
        if (!active || !buttonRef.current) return;
        buttonRef.current.replaceChildren();
        google.accounts.id.renderButton(buttonRef.current, {
          type: 'standard',
          theme: dark ? 'filled_black' : 'outline',
          size: 'large',
          text: 'signin_with',
          locale,
          width: 280,
        });
      })
      .catch(() => {
        if (active) setRefusal(latest.current.text.googleUnavailable);
      });
    return () => {
      active = false;
    };
  }, [clientId, locale, dark, navigate]);

  if (signedIn) return <Navigate to="/" replace />;

  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/40 p-4">
      <div className="flex w-full max-w-sm flex-col items-center gap-6 rounded-2xl border bg-card p-8 text-center text-card-foreground shadow-sm">
        <div className="flex flex-col items-center gap-2">
          {logo}
          <h1 className="font-heading text-xl font-semibold tracking-tight">{title}</h1>
          <p className="text-sm text-muted-foreground">{subtitle ?? text.signInWithGoogle}</p>
        </div>
        {/* The frame of the Google button is a light page. In a dark page the browser paints it on white. */}
        <div
          ref={buttonRef}
          className="flex min-h-11 justify-center [color-scheme:light]"
          aria-busy={busy}
        />
        {busy && <p className="text-sm text-muted-foreground">{text.signingIn}</p>}
        {refusal && (
          <p
            role="alert"
            className="flex w-full items-start gap-2 rounded-lg bg-danger-soft p-3 text-left text-sm text-danger-strong"
          >
            <CircleAlertIcon className="mt-0.5 size-4 shrink-0" aria-hidden />
            {refusal}
          </p>
        )}
        {footer}
      </div>
    </main>
  );
}
