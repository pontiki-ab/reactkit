'use client';

import { ChevronDown } from 'lucide-react';
import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { cn } from '../ui/cn.js';
import type { SiteLink } from './link.js';
import type { SiteNavGroup, SiteNavLink } from './nav.js';
import { ActiveBar, NavLabel, navEntryClass } from './nav-item.js';

// NavDropdown is a menu group as a disclosure: a button that shows or hides a list of links. The links
// stay in the HTML while hidden, so crawlers and the page source see every page of the menu.
export function NavDropdown<H extends string>({
  group,
  active,
  Link,
}: {
  group: SiteNavGroup<H>;
  active: SiteNavLink<H> | undefined;
  Link: SiteLink<H>;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const Icon = group.icon;
  const isActive = active !== undefined && group.links.includes(active);

  useEffect(() => {
    if (!isOpen) return;
    function closeOnOutsidePointer(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setIsOpen(false);
    }
    document.addEventListener('pointerdown', closeOnOutsidePointer);
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointer);
  }, [isOpen]);

  function closeOnEscape(event: KeyboardEvent) {
    if (event.key !== 'Escape' || !isOpen) return;
    setIsOpen(false);
    buttonRef.current?.focus();
  }

  function closeOnFocusOut(event: FocusEvent) {
    if (!rootRef.current?.contains(event.relatedTarget as Node | null)) setIsOpen(false);
  }

  return (
    <div ref={rootRef} className="relative" onKeyDown={closeOnEscape} onBlur={closeOnFocusOut}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className={navEntryClass(isActive)}
        data-testid={`nav-dropdown-${group.id}`}
      >
        <span className="flex items-center gap-0.5">
          <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
          <ChevronDown
            size={16}
            strokeWidth={1.5}
            aria-hidden="true"
            className={cn('transition-transform', isOpen && 'rotate-180')}
          />
        </span>
        <NavLabel>{group.label}</NavLabel>
        {isActive && <ActiveBar />}
      </button>
      <ul
        id={panelId}
        hidden={!isOpen}
        className="absolute top-full left-1/2 z-50 mt-3 min-w-56 -translate-x-1/2 rounded-lg border border-border bg-card p-2"
      >
        {group.links.map((link) => {
          const LinkIcon = link.icon;
          const isLinkActive = link === active;
          return (
            <li key={link.id}>
              <Link
                href={link.href}
                onClick={() => setIsOpen(false)}
                aria-current={isLinkActive ? 'page' : undefined}
                className={cn(
                  'flex items-center gap-3 rounded px-3 py-2 text-sm transition-colors hover:bg-muted',
                  isLinkActive ? 'font-semibold text-primary' : 'text-foreground',
                )}
              >
                <LinkIcon size={18} strokeWidth={1.5} aria-hidden="true" />
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
