'use client';

import * as React from 'react';
import { Separator as SeparatorPrimitive } from 'radix-ui';

import { cn } from './cn.js';

// A vertical separator stretches to the height of its row, unless the caller sets an h- class.
// Then the align-items of the row places it, so an h-5 separator sits centred in a centred row.
function Separator({
  className,
  orientation = 'horizontal',
  decorative = true,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root>) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:not-[[class*='_h-']]:self-stretch",
        className,
      )}
      {...props}
    />
  );
}

export { Separator };
