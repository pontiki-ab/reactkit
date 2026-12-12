'use client';

import { HouseIcon, SearchXIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/use-page-title.js';
import { useKitText } from '../locale/index.js';
import { Button } from '../ui/button.js';

// NotFoundPage is the page of the route * inside the AppShell. appName names the app in the browser tab.
export function NotFoundPage({ appName }: { appName: string }) {
  const text = useKitText();
  usePageTitle(text.notFoundTitle, appName);
  return (
    <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed px-6 py-12 text-center">
      <SearchXIcon className="size-10 text-muted-foreground" aria-hidden />
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-lg font-semibold">{text.notFoundTitle}</h1>
        <p className="text-sm text-muted-foreground">{text.notFoundBody}</p>
      </div>
      <Button asChild>
        <Link to="/">
          <HouseIcon />
          {text.notFoundHome}
        </Link>
      </Button>
    </div>
  );
}
