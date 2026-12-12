'use client';

import { ChevronDown } from 'lucide-react';
import { useEffect, useEffectEvent, useRef, type RefObject } from 'react';
import type { LoadedPages } from '../hooks/use-load-more.js';
import { useKitText } from '../locale/index.js';
import { Button } from '../ui/button.js';

type Pages = Pick<LoadedPages<unknown>, 'hasMore' | 'loadingMore' | 'moreFailed' | 'more'>;

// ShowMore loads the next page when it scrolls into view. The button stays for keyboard users. After
// a failed page only a click tries again, because a new observer reports the element in view at once.
export function ShowMore({ pages }: { pages: Pages }) {
  const t = useKitText();
  const end = useRef<HTMLDivElement>(null);
  useReachEnd(end, pages.hasMore && !pages.loadingMore && !pages.moreFailed, pages.more);
  if (!pages.hasMore) return null;
  return (
    <div ref={end} className="flex justify-center">
      <Button variant="outline" disabled={pages.loadingMore} onClick={pages.more}>
        <ChevronDown aria-hidden />
        {t.showMore}
      </Button>
    </div>
  );
}

// The observer starts again after each page, because it reports an element that is still in view
// only when it starts.
function useReachEnd(ref: RefObject<HTMLElement | null>, enabled: boolean, onReach: () => void) {
  const reach = useEffectEvent(onReach);

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) reach();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, enabled]);
}
