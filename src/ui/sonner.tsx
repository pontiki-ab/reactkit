'use client';

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from 'lucide-react';
import { Toaster as Sonner, type ToasterProps } from 'sonner';

import { useIsMobile } from '../hooks/use-media-query.js';

function Toaster({ ...props }: ToasterProps) {
  const isMobile = useIsMobile();

  return (
    <Sonner
      position={isMobile ? 'top-center' : 'bottom-right'}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
          '--border-radius': 'var(--radius)',
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          // The close button is 20 px. The pseudo element grows its touch target to 44 px on a phone.
          closeButton: "max-md:after:absolute max-md:after:-inset-3 max-md:after:content-['']",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
