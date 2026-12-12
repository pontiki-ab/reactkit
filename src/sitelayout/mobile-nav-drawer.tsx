'use client';

import { X } from 'lucide-react';
import { useEffect, useId } from 'react';
import { Drawer as DrawerPrimitive } from 'vaul';
import { useBelowWidth } from '../hooks/use-media-query.js';
import { useKitText } from '../locale/index.js';
import { Button } from '../ui/button.js';
import { cn } from '../ui/cn.js';
import { LanguageToggle, type SiteLanguage } from './language-toggle.js';
import type { SiteLink } from './link.js';
import { isNavGroup, type SiteNavEntry, type SiteNavGroup, type SiteNavLink } from './nav.js';

interface MobileNavDrawerProps<H extends string> {
  nav: SiteNavEntry<H>[];
  active: SiteNavLink<H> | undefined;
  Link: SiteLink<H>;
  languages: SiteLanguage[];
  // menuWidthPx is the width where the header shows the menu. The drawer closes when the window grows past it.
  menuWidthPx: number;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

function DrawerLink<H extends string>({
  link,
  isActive,
  Link,
  onClick,
}: {
  link: SiteNavLink<H>;
  isActive: boolean;
  Link: SiteLink<H>;
  onClick: () => void;
}) {
  const Icon = link.icon;
  return (
    <Link
      href={link.href}
      onClick={onClick}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'flex cursor-pointer items-center gap-3 py-1.5 text-muted-foreground transition-colors hover:text-primary',
        isActive && 'font-semibold text-primary',
      )}
      data-testid={`mobile-nav-${link.id}`}
    >
      <Icon size={20} strokeWidth={1.5} aria-hidden="true" />
      <span className="text-sm">{link.label}</span>
    </Link>
  );
}

function DrawerGroup<H extends string>({
  group,
  active,
  Link,
  onClick,
}: {
  group: SiteNavGroup<H>;
  active: SiteNavLink<H> | undefined;
  Link: SiteLink<H>;
  onClick: () => void;
}) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId}>
      <h2
        id={headingId}
        className="mb-1 text-xs font-semibold tracking-wide text-foreground uppercase"
      >
        {group.label}
      </h2>
      <ul>
        {group.links.map((link) => (
          <li key={link.id}>
            <DrawerLink link={link} isActive={link === active} Link={Link} onClick={onClick} />
          </li>
        ))}
      </ul>
    </section>
  );
}

// MobileNavDrawer is the menu below the header breakpoint. It shows each group of the header menu as a
// headed list, so every link is one tap away.
export function MobileNavDrawer<H extends string>({
  nav,
  active,
  Link,
  languages,
  menuWidthPx,
  isOpen,
  onOpenChange,
}: MobileNavDrawerProps<H>) {
  const text = useKitText();
  const isNarrow = useBelowWidth(menuWidthPx);
  const close = () => onOpenChange(false);

  useEffect(() => {
    if (!isNarrow && isOpen) onOpenChange(false);
  }, [isNarrow, isOpen, onOpenChange]);

  return (
    <DrawerPrimitive.Root open={isOpen} onOpenChange={onOpenChange} direction="right" noBodyStyles>
      <DrawerPrimitive.Portal>
        <DrawerPrimitive.Overlay className="fixed inset-0 z-50 bg-overlay" />
        <DrawerPrimitive.Content className="fixed top-0 right-0 bottom-0 z-50 flex w-80 max-w-full flex-col bg-card">
          <div className="flex items-center justify-between border-b border-border p-4">
            <DrawerPrimitive.Title className="text-lg font-semibold">
              {text.menu}
            </DrawerPrimitive.Title>
            <DrawerPrimitive.Close asChild>
              <Button variant="ghost" size="icon" aria-label={text.closeMenu}>
                <X size={24} />
              </Button>
            </DrawerPrimitive.Close>
          </div>
          <DrawerPrimitive.Description className="sr-only">
            {text.mainMenu}
          </DrawerPrimitive.Description>
          <nav
            aria-label={text.mainMenu}
            className="flex flex-1 flex-col gap-5 overflow-y-auto p-4"
          >
            {nav.map((entry) =>
              isNavGroup(entry) ? (
                <DrawerGroup
                  key={entry.id}
                  group={entry}
                  active={active}
                  Link={Link}
                  onClick={close}
                />
              ) : (
                <DrawerLink
                  key={entry.id}
                  link={entry}
                  isActive={entry === active}
                  Link={Link}
                  onClick={close}
                />
              ),
            )}
          </nav>
          <div className="border-t border-border p-4">
            <LanguageToggle languages={languages} />
          </div>
        </DrawerPrimitive.Content>
      </DrawerPrimitive.Portal>
    </DrawerPrimitive.Root>
  );
}
