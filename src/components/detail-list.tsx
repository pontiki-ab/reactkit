import type { ReactNode } from 'react';

export interface DetailItem {
  label: string;
  value: ReactNode;
}

// DetailList shows label and value pairs. From 640 px each label sits left of its value, below
// that above it. A long value, such as a URL, wraps anywhere.
export function DetailList({ items }: { items: DetailItem[] }) {
  return (
    <dl className="grid grid-cols-1 gap-x-6 text-sm sm:grid-cols-[12rem_1fr] sm:gap-y-4">
      {items.map((item) => (
        <div key={item.label} className="contents">
          <dt className="text-muted-foreground">{item.label}</dt>
          <dd className="mb-3 wrap-anywhere sm:mb-0">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
