import type { ReactNode } from 'react';
import { Separator } from '../ui/separator.js';
import { SidebarTrigger } from '../ui/sidebar.js';

interface TopBarProps {
  title: ReactNode;
  // actions sit at the right end, such as a link to the public site.
  actions?: ReactNode;
}

export function TopBar({ title, actions }: TopBarProps) {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-2 border-b bg-background/90 px-3 backdrop-blur md:px-4">
      <SidebarTrigger />
      <Separator orientation="vertical" className="mx-1 h-5 data-vertical:self-center" />
      <span className="min-w-0 truncate text-sm font-medium">{title}</span>
      {actions && <div className="ml-auto flex shrink-0 items-center gap-2">{actions}</div>}
    </header>
  );
}
