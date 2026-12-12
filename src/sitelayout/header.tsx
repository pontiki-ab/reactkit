'use client';

import { Menu } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useKitText } from '../locale/index.js';
import { Button } from '../ui/button.js';
import { cn } from '../ui/cn.js';
import { usePageLanguages } from './language-links.js';
import { LanguageToggle, type SiteLanguage } from './language-toggle.js';
import type { SiteLink } from './link.js';
import { MobileNavDrawer } from './mobile-nav-drawer.js';
import { activeNavLink, isNavGroup, type SiteNavEntry } from './nav.js';
import { NavDropdown } from './nav-dropdown.js';
import { NavItem } from './nav-item.js';

// Tailwind finds only class names that the source spells out, so each breakpoint lists its classes.
const MENU_BREAKPOINTS = {
  '45rem': { px: 720, menu: 'min-[45rem]:flex', button: 'min-[45rem]:hidden' },
  '62rem': { px: 992, menu: 'min-[62rem]:flex', button: 'min-[62rem]:hidden' },
} as const;

// MenuBreakpoint is the window width from which the header shows the menu instead of the menu button.
export type MenuBreakpoint = keyof typeof MENU_BREAKPOINTS;

export interface SiteHeaderProps<H extends string> {
  nav: SiteNavEntry<H>[];
  // pathname is the path of the page without the locale prefix, as next-intl's usePathname returns it.
  pathname: string;
  Link: SiteLink<H | '/'>;
  // brandMark is the logo left of brandName. Size it, such as with size-9.
  brandMark: ReactNode;
  brandName: string;
  // languages links the current page in each language. A PageLanguages of the page replaces them.
  languages: SiteLanguage[];
  menuBreakpoint: MenuBreakpoint;
}

// SiteHeader is the brand link, the menu, the language toggle and, below menuBreakpoint, the menu
// button that opens the drawer. Up to the lg breakpoint the menu takes a row of its own below the brand.
export function SiteHeader<H extends string>({
  nav,
  pathname,
  Link,
  brandMark,
  brandName,
  languages: headerLanguages,
  menuBreakpoint,
}: SiteHeaderProps<H>) {
  const text = useKitText();
  const languages = usePageLanguages() ?? headerLanguages;
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const breakpoint = MENU_BREAKPOINTS[menuBreakpoint];
  const active = activeNavLink(nav, pathname);

  return (
    <header className="border-b border-border bg-card px-4 py-3 md:px-6 md:py-4">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-3 lg:flex-nowrap">
        <Link
          href="/"
          className="order-1 flex w-fit shrink-0 items-center gap-2 transition-colors hover:text-primary"
        >
          {brandMark}
          <span className="text-2xl font-bold whitespace-nowrap text-primary xl:text-3xl">
            {brandName}
          </span>
        </Link>

        <nav
          aria-label={text.mainMenu}
          className={cn(
            'order-3 hidden w-full items-center justify-center gap-4 lg:order-2 lg:w-auto lg:flex-1',
            breakpoint.menu,
          )}
          data-testid="header-nav"
        >
          {nav.map((entry, index) => (
            <div key={entry.id} className="flex items-center gap-4">
              {index > 0 && <div className="h-8 w-px bg-border" aria-hidden="true" />}
              {isNavGroup(entry) ? (
                <NavDropdown group={entry} active={active} Link={Link} />
              ) : (
                <NavItem link={entry} isActive={entry === active} Link={Link} />
              )}
            </div>
          ))}
        </nav>

        <div className="order-2 flex shrink-0 items-center gap-1 lg:order-3">
          <LanguageToggle languages={languages} compact />
          <Button
            variant="ghost"
            size="icon"
            className={breakpoint.button}
            onClick={() => setIsDrawerOpen(true)}
            aria-label={text.menu}
          >
            <Menu size={24} />
          </Button>
        </div>

        <MobileNavDrawer
          nav={nav}
          active={active}
          Link={Link}
          languages={languages}
          menuWidthPx={breakpoint.px}
          isOpen={isDrawerOpen}
          onOpenChange={setIsDrawerOpen}
        />
      </div>
    </header>
  );
}
