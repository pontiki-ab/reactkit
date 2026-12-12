'use client';

import type { Ref } from 'react';
import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import { useLocale } from '../locale/index.js';
import { cn } from '../ui/cn.js';

export interface TurnstileFieldProps {
  siteKey: string;
  turnstileRef: Ref<TurnstileInstance | undefined>;
  onSuccess: (token: string) => void;
  onExpire: () => void;
  // onError defaults to onExpire, which drops the token.
  onError?: () => void;
  // action is the name the API checks in the token, such as contact.
  action?: string;
  appearance?: 'always' | 'execute' | 'interaction-only';
  theme?: 'auto' | 'light' | 'dark';
  size?: 'normal' | 'compact' | 'flexible';
  // onBeforeInteractive runs when Cloudflare asks for a click and the widget is about to show.
  onBeforeInteractive?: () => void;
  onAfterInteractive?: () => void;
  className?: string;
}

// TurnstileField shows the Cloudflare widget in the language of the LocaleProvider.
export function TurnstileField({
  siteKey,
  turnstileRef,
  onSuccess,
  onExpire,
  onError = onExpire,
  action,
  appearance = 'always',
  theme = 'auto',
  size = 'normal',
  onBeforeInteractive,
  onAfterInteractive,
  className,
}: TurnstileFieldProps) {
  const locale = useLocale();
  return (
    <div className={cn('flex justify-center', className)}>
      <Turnstile
        ref={turnstileRef}
        siteKey={siteKey}
        onSuccess={onSuccess}
        onExpire={onExpire}
        onError={onError}
        onBeforeInteractive={onBeforeInteractive}
        onAfterInteractive={onAfterInteractive}
        options={{ action, appearance, theme, size, language: locale }}
      />
    </div>
  );
}
