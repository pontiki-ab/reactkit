'use client';

import { Suspense, type ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import { useKitText } from '../locale/index.js';
import { SidebarInset, SidebarProvider } from '../ui/sidebar.js';
import { Skeleton } from '../ui/skeleton.js';
import { TooltipProvider } from '../ui/tooltip.js';

interface AppShellProps {
  // sidebar is the app's Sidebar, usually with a SidebarNav and a UserMenu or ThemeMenu.
  sidebar: ReactNode;
  // topBar is usually a TopBar.
  topBar: ReactNode;
  // children default to the Outlet of the route.
  children?: ReactNode;
}

// AppShell lays out a signed-in page: a skip link, the sidebar, the top bar and the page in one main
// landmark. A lazy page shows a skeleton while it loads.
export function AppShell({ sidebar, topBar, children }: AppShellProps) {
  const text = useKitText();
  return (
    <TooltipProvider>
      <SidebarProvider>
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-background px-3 py-2 text-sm font-medium focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          {text.skipToContent}
        </a>
        {sidebar}
        <SidebarInset id="main" tabIndex={-1} className="outline-none">
          {topBar}
          <div className="mx-auto w-full max-w-6xl p-4 md:p-8">
            <Suspense fallback={<PageLoading label={text.loading} />}>
              {children ?? <Outlet />}
            </Suspense>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}

function PageLoading({ label }: { label: string }) {
  return (
    <div role="status" aria-label={label} className="flex flex-col gap-4">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-72 max-w-full" />
      <Skeleton className="h-48 w-full" />
    </div>
  );
}
