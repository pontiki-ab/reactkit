import type { ReactNode } from 'react';

// FormActions holds the submit buttons of a form. On a phone it sticks to the bottom of the screen,
// so Save stays in reach on a long form.
export function FormActions({ children }: { children: ReactNode }) {
  return (
    <div className="sticky bottom-0 z-10 -mx-4 flex flex-wrap items-center gap-2 border-t bg-background/95 px-4 py-3 backdrop-blur md:static md:mx-0 md:border-0 md:p-0">
      {children}
    </div>
  );
}
