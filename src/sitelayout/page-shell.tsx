import type { ReactNode } from 'react';

// PageShell is the width and padding of a page below the header, with its breadcrumb on top.
export function PageShell({
  breadcrumb,
  children,
}: {
  breadcrumb?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 md:px-6">
      {breadcrumb}
      {children}
    </div>
  );
}
