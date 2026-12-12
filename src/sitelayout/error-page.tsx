'use client';

import { useRouter } from 'next/navigation.js';
import { startTransition, useEffect } from 'react';
import { useKitText } from '../locale/index.js';
import { Button } from '../ui/button.js';

export interface SiteErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

// SiteError is the error page of a route segment, the default export of error.tsx. A failed API call
// during the render ends here with HTTP 500. Try again renders the server part again too, because reset
// alone only renders the client part. text-destructive is a fill with 1.9:1 contrast on white, so the text
// uses text-destructive-foreground.
export function SiteError({ error, reset }: SiteErrorProps) {
  const text = useKitText();
  const router = useRouter();

  useEffect(() => {
    console.error('[segment error]', error);
  }, [error]);

  return (
    <div data-testid="segment-error-state" className="py-8 text-center">
      <p className="mb-4 text-destructive-foreground">{text.pageFailed}</p>
      <Button
        variant="outline"
        onClick={() =>
          startTransition(() => {
            router.refresh();
            reset();
          })
        }
      >
        {text.tryAgain}
      </Button>
    </div>
  );
}
