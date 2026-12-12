'use client';

import { useRef, useState, type DependencyList } from 'react';
import { useAction } from './use-action.js';
import { useLoad, type Loaded } from './use-load.js';

export interface Page<T> {
  items: T[];
  total: number;
}

// PagedList is the list so far. next is the offset of the next page. It also counts the rows that
// append dropped as repeats, so it can be larger than the number of items.
interface PagedList<T> extends Page<T> {
  next: number;
}

export interface LoadedPages<T> extends Loaded<PagedList<T>> {
  more: () => void;
  loadingMore: boolean;
  moreFailed: boolean;
  hasMore: boolean;
}

// useLoadMore loads the first page like useLoad, and more appends the next page to it. While the
// first page of new deps loads, the list shows the old rows, so more does nothing and hasMore is
// false. A page that arrives after the first page was loaded again belongs to the old list, so more
// drops it. keyOf names a row, so append drops a row that a new row pushed onto the next page.
export function useLoadMore<T>(
  load: (offset: number) => Promise<Page<T>>,
  deps: DependencyList,
  keyOf: (item: T) => string,
): LoadedPages<T> {
  const firstLoads = useRef(0);
  const [moreFailed, setMoreFailed] = useState(false);
  const loaded = useLoad(() => {
    firstLoads.current++;
    setMoreFailed(false);
    return load(0).then((page) => ({ ...page, next: page.items.length }));
  }, deps);
  const { busy, run } = useAction();
  const { data, loading, setData } = loaded;
  const hasMore = !loading && data !== null && data.next < data.total;

  const more = () => {
    if (!hasMore) return;
    const since = firstLoads.current;
    void run(
      () =>
        load(data.next).catch((e: unknown) => {
          if (since === firstLoads.current) setMoreFailed(true);
          throw e;
        }),
      (page) => {
        if (since !== firstLoads.current) return;
        setMoreFailed(false);
        setData((d) => d && append(d, page, keyOf));
      },
    );
  };

  return { ...loaded, more, loadingMore: busy, moreFailed, hasMore };
}

function append<T>(list: PagedList<T>, page: Page<T>, keyOf: (item: T) => string): PagedList<T> {
  const held = new Set(list.items.map(keyOf));
  return {
    items: [...list.items, ...page.items.filter((item) => !held.has(keyOf(item)))],
    total: page.total,
    next: list.next + page.items.length,
  };
}
