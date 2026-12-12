import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '../ui/cn.js';

export function SectionTitle({
  id,
  icon: Icon,
  children,
}: {
  id?: string;
  icon?: LucideIcon;
  children: ReactNode;
}) {
  return (
    <h2 id={id} className={cn('text-base font-semibold', Icon && 'flex items-center gap-2')}>
      {Icon && <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden />}
      {children}
    </h2>
  );
}
