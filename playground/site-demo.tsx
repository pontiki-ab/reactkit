import { LocaleProvider, type Locale } from '@yama6a/reactkit/locale';
import {
  HydrationMarker,
  PageBreadcrumb,
  PageShell,
  SiteFooter,
  SiteHeader,
  SiteNotFound,
  type SiteLinkProps,
  type SiteNavEntry,
} from '@yama6a/reactkit/sitelayout';
import { Card, CardContent } from '@yama6a/reactkit/ui/card';
import {
  BookOpen,
  CalendarClock,
  ChartColumn,
  GraduationCap,
  HelpCircle,
  Landmark,
  Lighthouse,
  Newspaper,
  PiggyBank,
  Search,
  ShieldCheck,
} from 'lucide-react';

// The site demo is a public data site page with the sitelayout frame: ?page=site for a page with a
// breadcrumb, ?page=site-404 for the 404 page. The navigation is the one of sparfyren-fe.

const NAV: SiteNavEntry<string>[] = [
  {
    id: 'compare',
    label: 'Compare',
    icon: ChartColumn,
    links: [
      { id: 'savings', href: '/savings-accounts', label: 'Savings accounts', icon: PiggyBank },
      { id: 'fixed', href: '/fixed-term', label: 'Fixed-term accounts', icon: CalendarClock },
    ],
  },
  { id: 'finder', href: '/finder', label: 'Account finder', icon: Search },
  {
    id: 'banks',
    label: 'Banks and guarantee',
    icon: Landmark,
    links: [
      { id: 'providers', href: '/banks', label: 'Banks', icon: Landmark },
      {
        id: 'guarantee',
        href: '/deposit-guarantee',
        label: 'Deposit guarantee',
        icon: ShieldCheck,
      },
    ],
  },
  {
    id: 'guides',
    label: 'Guides',
    icon: GraduationCap,
    links: [
      { id: 'learn', href: '/learn', label: 'Learn', icon: GraduationCap },
      { id: 'faq', href: '/learn/faq', label: 'FAQ', icon: HelpCircle },
      { id: 'dictionary', href: '/learn/dictionary', label: 'Dictionary', icon: BookOpen },
    ],
  },
  { id: 'news', href: '/news', label: 'News', icon: Newspaper },
];

const COLUMNS = [
  {
    title: 'Compare',
    links: [
      { href: '/savings-accounts', label: 'Savings accounts' },
      { href: '/fixed-term', label: 'Fixed-term accounts' },
      { href: '/banks', label: 'Banks' },
    ],
  },
  {
    title: 'The site',
    links: [
      { href: '/about', label: 'About' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/terms', label: 'Terms of use' },
      { href: '/privacy', label: 'Privacy policy' },
    ],
  },
];

function Anchor({ href, ...props }: SiteLinkProps<string>) {
  return <a href={`#${href}`} {...props} />;
}

function BrandMark({ className }: { className: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground ${className}`}
      aria-hidden="true"
    >
      <Lighthouse className="size-3/4" strokeWidth={2.25} />
    </span>
  );
}

function pageUrl(locale: Locale, href: string): string {
  return `https://www.example.se/${locale}${href === '/' ? '' : href}`;
}

function BankPage({ locale }: { locale: Locale }) {
  return (
    <PageShell
      breadcrumb={
        <PageBreadcrumb
          locale={locale}
          crumbs={[
            { name: 'Banks', href: '/banks' },
            { name: 'Skandinaviska Enskilda Banken', href: '/banks/seb' },
          ]}
          Link={Anchor}
          pageUrl={pageUrl}
        />
      }
    >
      <h1 className="mt-2 mb-4 text-3xl font-bold">Skandinaviska Enskilda Banken</h1>
      <Card>
        <CardContent className="py-6 text-muted-foreground">
          The rates of the bank go here. The header marks Banks, because this page sits under
          /banks.
        </CardContent>
      </Card>
    </PageShell>
  );
}

export function SiteDemoPage({ page, locale }: { page: string; locale: Locale }) {
  return (
    <LocaleProvider locale={locale}>
      <HydrationMarker>
        <div className="flex min-h-screen flex-col">
          <SiteHeader
            nav={NAV}
            pathname="/banks/seb"
            Link={Anchor}
            brandMark={<BrandMark className="size-9" />}
            brandName="Sparfyren"
            languages={[
              { locale: 'sv', href: '?page=site&locale=sv' },
              { locale: 'en', href: '?page=site&locale=en' },
            ]}
            menuBreakpoint="62rem"
          />
          <main className="flex-1">
            {page === 'site-404' ? (
              <SiteNotFound
                Link={Anchor}
                links={[
                  { href: '/savings-accounts', label: 'Savings accounts' },
                  { href: '/finder', label: 'Account finder' },
                ]}
              />
            ) : (
              <BankPage locale={locale} />
            )}
          </main>
          <SiteFooter
            locale={locale}
            Link={Anchor}
            brandMark={<BrandMark className="size-12" />}
            brandName="Sparfyren"
            tagline="Compare the interest rates of savings accounts in Sweden. Free and without ads."
            columns={COLUMNS}
          >
            <a href="#/contact" className="text-muted-foreground hover:text-foreground">
              Sister site: Bolån Radar
            </a>
          </SiteFooter>
        </div>
      </HydrationMarker>
    </LocaleProvider>
  );
}
