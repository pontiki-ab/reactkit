import { Inbox, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  title?: string;
  // icon is SearchX when a filter matched nothing, and Inbox for a list that has no entry yet.
  icon?: LucideIcon;
  action?: ReactNode;
  children: ReactNode;
}

export function EmptyState({ title, icon: Icon = Inbox, action, children }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-xl border border-dashed p-6 text-sm">
      <Icon className="size-8 text-muted-foreground" aria-hidden />
      {title && <h2 className="text-base font-semibold">{title}</h2>}
      <p className="max-w-prose text-muted-foreground">{children}</p>
      {action}
    </div>
  );
}
