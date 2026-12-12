'use client';

import type { LucideIcon } from 'lucide-react';
import { createContext, useContext, type ReactNode } from 'react';
import { usePageTitle } from '../hooks/use-page-title.js';

const AppNameContext = createContext<string | null>(null);

// PageTitleProvider names the app once for every PageHeader below it. Without it PageHeader leaves
// the tab title alone.
export function PageTitleProvider({ appName, children }: { appName: string; children: ReactNode }) {
  return <AppNameContext.Provider value={appName}>{children}</AppNameContext.Provider>;
}

// Below md, up to 2 actions stay on the title row and show only their icon. The text stays in the
// button as its accessible name. Only an action whose first element is an svg shrinks, so a link
// with a trailing icon keeps its text. With 3 or more, the actions move to a row of their own under
// the description.
const actionsClass = [
  'flex flex-wrap items-center gap-2',
  'max-md:has-[>:nth-child(3)]:order-last max-md:has-[>:nth-child(3)]:basis-full',
  'max-md:not-has-[>:nth-child(3)]:[&>:has(>svg:first-child)]:size-11 max-md:not-has-[>:nth-child(3)]:[&>:has(>svg:first-child)]:gap-0 max-md:not-has-[>:nth-child(3)]:[&>:has(>svg:first-child)]:p-0 max-md:not-has-[>:nth-child(3)]:[&>:has(>svg:first-child)]:text-[0px]',
].join(' ');

interface PageHeaderProps {
  title: ReactNode;
  // tabTitle names the page in the browser tab, for a title that is not a plain string.
  tabTitle?: string;
  icon?: LucideIcon;
  description?: ReactNode;
  // meta holds badges or short facts under the title, such as the status of an article.
  meta?: ReactNode;
  actions?: ReactNode;
}

export function PageHeader({
  title,
  tabTitle,
  icon: Icon,
  description,
  meta,
  actions,
}: PageHeaderProps) {
  const appName = useContext(AppNameContext);
  const page = tabTitle ?? (typeof title === 'string' ? title : null);
  usePageTitle(appName === null ? null : page, appName ?? '');
  return (
    <header className="flex flex-wrap items-center gap-x-3 gap-y-2">
      {Icon && (
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
          <Icon className="size-5" aria-hidden />
        </span>
      )}
      <h1 className="min-w-0 flex-1 text-xl font-semibold tracking-tight md:text-2xl">{title}</h1>
      {actions && <div className={actionsClass}>{actions}</div>}
      {description && (
        <div className="basis-full">
          <p className="max-w-prose text-sm text-muted-foreground">{description}</p>
        </div>
      )}
      {meta && <div className="flex basis-full flex-wrap items-center gap-2 text-sm">{meta}</div>}
    </header>
  );
}
