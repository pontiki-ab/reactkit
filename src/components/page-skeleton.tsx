'use client';

import { useKitText } from '../locale/index.js';
import { Skeleton } from '../ui/skeleton.js';
import { LoadFailed } from './load-failed.js';

export function PageSkeleton({ failed = false }: { failed?: boolean }) {
  const t = useKitText();
  if (failed) return <LoadFailed />;
  return (
    <div role="status" aria-label={t.loading} className="flex flex-col gap-4">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-24 w-2/3" />
    </div>
  );
}
