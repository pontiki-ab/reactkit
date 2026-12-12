import type { ComponentType, ReactNode } from 'react';

// SiteLinkProps are the props that sitelayout passes to the Link of the site. H is the href type of the
// site, such as the pathnames of next-intl, so a typo in a nav href fails the typecheck.
export interface SiteLinkProps<H> {
  href: H;
  className?: string;
  children?: ReactNode;
  onClick?: () => void;
  'aria-current'?: 'page';
  'data-testid'?: string;
}

export type SiteLink<H> = ComponentType<SiteLinkProps<H>>;

// LinkItem is a link with its visible text, such as a footer link.
export interface LinkItem<H> {
  href: H;
  label: string;
}
