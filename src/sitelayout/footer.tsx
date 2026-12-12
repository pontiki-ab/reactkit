import type { ReactNode } from 'react';
import { texts, type Locale } from '../locale/texts.js';
import type { LinkItem, SiteLink } from './link.js';

export interface FooterColumn<H> {
  title: string;
  links: LinkItem<H>[];
}

export interface SiteFooterProps<H> {
  locale: Locale;
  Link: SiteLink<H | '/'>;
  // brandMark is the logo left of brandName. Size it, such as with size-12.
  brandMark: ReactNode;
  brandName: string;
  tagline: string;
  // columns holds 1 to 4 link columns right of the brand.
  columns: FooterColumn<H>[];
  // children go below the tagline, such as the contact address or a link to a sister site.
  children?: ReactNode;
}

// The brand takes 2 columns of the grid, and each link column 1.
const GRID_COLUMNS: Record<number, string> = {
  1: 'md:grid-cols-3',
  2: 'md:grid-cols-4',
  3: 'md:grid-cols-5',
  4: 'md:grid-cols-6',
};

// SiteFooter has no "use client", so a server layout renders it. That is why it takes locale.
export function SiteFooter<H>({
  locale,
  Link,
  brandMark,
  brandName,
  tagline,
  columns,
  children,
}: SiteFooterProps<H>) {
  const copyright = texts[locale].copyright
    .replace('{year}', String(new Date().getFullYear()))
    .replace('{brand}', brandName);

  return (
    <footer className="border-t border-border bg-card py-8">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className={`grid grid-cols-1 gap-8 text-sm ${GRID_COLUMNS[columns.length]}`}>
          <div className="flex flex-col items-start gap-3 md:col-span-2 md:pr-8">
            <Link
              href="/"
              className="flex w-fit items-center gap-3 text-foreground transition-colors hover:text-primary"
            >
              {brandMark}
              <span className="text-xl font-semibold">{brandName}</span>
            </Link>
            <p className="text-muted-foreground">{tagline}</p>
            {children}
          </div>
          {columns.map((column) => (
            <div key={column.title} className="md:mt-8">
              <strong className="mb-3 block font-semibold text-foreground">{column.title}</strong>
              <nav aria-label={column.title} className="flex flex-col gap-2">
                {column.links.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>
        <hr className="my-6 border-border" />
        <p className="text-sm text-muted-foreground">{copyright}</p>
      </div>
    </footer>
  );
}
