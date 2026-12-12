import { createNavigation } from 'next-intl/navigation';
import { defineRouting } from 'next-intl/routing';
import { describe, expect, it } from 'vitest';
import { Home } from 'lucide-react';
import { createSeo } from '../seo/create-seo.js';
import { SiteFooter } from './footer.js';
import { SiteHeader } from './header.js';
import { PageBreadcrumb } from './page-breadcrumb.js';

const routing = defineRouting({
  locales: ['sv', 'en'],
  defaultLocale: 'sv',
  pathnames: {
    '/': '/',
    '/sparkonton': { sv: '/sparkonton', en: '/savings-accounts' },
    '/banker/[id]': { sv: '/banker/[id]', en: '/banks/[id]' },
  },
});

const { Link, getPathname } = createNavigation(routing);
// PageHref is how the sites type an href, from the getPathname of their navigation.
type PageHref = Parameters<typeof getPathname>[0]['href'];
const provider: PageHref = { pathname: '/banker/[id]', params: { id: 'seb' } };

const seo = createSeo({
  siteUrl: 'https://www.example.se',
  locales: routing.locales,
  defaultLocale: 'sv',
  languageTags: { sv: 'sv-SE', en: 'en-GB' },
  getPathname,
  brandName: 'Sparfyren',
  indexable: false,
});

describe('SiteLink', () => {
  it('takes the Link and pageUrl of next-intl', () => {
    const header = (
      <SiteHeader
        nav={[{ id: 'savings', href: '/sparkonton', label: 'Sparkonton', icon: Home }]}
        pathname="/sparkonton"
        Link={Link}
        brandMark={null}
        brandName="Sparfyren"
        languages={[]}
        menuBreakpoint="62rem"
      />
    );
    const footer = (
      <SiteFooter
        locale="sv"
        Link={Link}
        brandMark={null}
        brandName="Sparfyren"
        tagline=""
        columns={[{ title: 'Jämför', links: [{ href: '/sparkonton', label: 'Sparkonton' }] }]}
      />
    );
    const breadcrumb = (
      <PageBreadcrumb
        locale="sv"
        crumbs={[{ name: 'SEB', href: provider }]}
        Link={Link}
        pageUrl={seo.pageUrl}
      />
    );
    expect([header, footer, breadcrumb]).toHaveLength(3);
  });
});
