import type { LucideIcon } from 'lucide-react';

// SiteNavLink is a page of the menu. id names its test IDs, such as nav-item-<id>. activeUnder holds more
// paths whose pages mark the link, such as /data-api under the link to /historic.
export interface SiteNavLink<H extends string> {
  id: string;
  href: H;
  label: string;
  icon: LucideIcon;
  activeUnder?: string[];
}

// SiteNavGroup is a menu entry that opens a list of pages instead of linking to one.
export interface SiteNavGroup<H extends string> {
  id: string;
  label: string;
  icon: LucideIcon;
  links: SiteNavLink<H>[];
}

export type SiteNavEntry<H extends string> = SiteNavLink<H> | SiteNavGroup<H>;

export function isNavGroup<H extends string>(entry: SiteNavEntry<H>): entry is SiteNavGroup<H> {
  return 'links' in entry;
}

// / covers only the home page, because no path starts with //.
function covers(path: string, pathname: string): boolean {
  return pathname === path || pathname.startsWith(`${path}/`);
}

// activeNavLink returns the link whose path covers pathname with the most characters. So a course chapter
// marks its course, not the learn hub. A page outside the menu marks nothing.
export function activeNavLink<H extends string>(
  nav: SiteNavEntry<H>[],
  pathname: string,
): SiteNavLink<H> | undefined {
  let active: SiteNavLink<H> | undefined;
  let length = -1;
  for (const link of nav.flatMap((entry) => (isNavGroup(entry) ? entry.links : [entry]))) {
    for (const path of [link.href, ...(link.activeUnder ?? [])]) {
      if (covers(path, pathname) && path.length > length) {
        active = link;
        length = path.length;
      }
    }
  }
  return active;
}
