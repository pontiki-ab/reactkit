import { Fragment } from 'react';
import { texts, type Locale } from '../locale/texts.js';
import { JsonLd, breadcrumbList } from '../seo/jsonld.js';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../ui/breadcrumb.js';
import type { SiteLink } from './link.js';

export interface Crumb<H> {
  name: string;
  href: H;
}

export interface PageBreadcrumbProps<L extends Locale, H> {
  locale: L;
  // crumbs are the pages after the home page. The last one is the page itself.
  crumbs: Crumb<H>[];
  Link: SiteLink<H | '/'>;
  // pageUrl returns the absolute URL of a page. pageUrl of createSeo in seo fits as it is.
  pageUrl: (locale: L, href: H | '/') => string;
}

// PageBreadcrumb is the visible breadcrumb of a page and its BreadcrumbList JSON-LD. Both start at the
// home page. It has no "use client", so a server page renders it.
export function PageBreadcrumb<L extends Locale, H>({
  locale,
  crumbs,
  Link,
  pageUrl,
}: PageBreadcrumbProps<L, H>) {
  const text = texts[locale];
  const trail: Crumb<H | '/'>[] = [{ name: text.home, href: '/' }, ...crumbs];

  return (
    <>
      <JsonLd
        data={breadcrumbList(trail.map(({ name, href }) => ({ name, url: pageUrl(locale, href) })))}
      />
      <Breadcrumb aria-label={text.breadcrumb} className="mb-4">
        <BreadcrumbList>
          {trail.map((crumb, index) => (
            <Fragment key={crumb.name}>
              {index > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem className="min-w-0">
                {index === trail.length - 1 ? (
                  <BreadcrumbPage className="truncate">{crumb.name}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link href={crumb.href}>{crumb.name}</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </>
  );
}
