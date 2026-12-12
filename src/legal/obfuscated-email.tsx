'use client';

import { useSyncExternalStore } from 'react';
import { cn } from '../ui/cn.js';

function subscribe() {
  return () => undefined;
}

// ObfuscatedEmail joins the address in the browser after hydration, so the HTML that a scraper reads
// never holds it.
export function ObfuscatedEmail({
  user,
  domain,
  className,
}: {
  user: string;
  domain: string;
  className?: string;
}) {
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  if (!hydrated) return null;

  const email = `${user}@${domain}`;
  return (
    <a href={`mailto:${email}`} className={cn('underline underline-offset-2', className)}>
      {email}
    </a>
  );
}
