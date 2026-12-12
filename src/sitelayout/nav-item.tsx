import { cn } from '../ui/cn.js';
import type { SiteLink } from './link.js';
import type { SiteNavLink } from './nav.js';

// navEntryClass holds the classes of a header menu entry, a link or a group button.
export function navEntryClass(isActive: boolean): string {
  return cn(
    'relative flex cursor-pointer flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-primary',
    isActive && 'font-semibold text-primary',
  );
}

export function ActiveBar() {
  return (
    <span
      className="absolute right-0 -bottom-2 left-0 h-0.5 rounded-full bg-primary"
      aria-hidden="true"
    />
  );
}

export function NavLabel({ children }: { children: string }) {
  return <span className="min-w-[85px] text-center text-sm whitespace-nowrap">{children}</span>;
}

export function NavItem<H extends string>({
  link,
  isActive,
  Link,
}: {
  link: SiteNavLink<H>;
  isActive: boolean;
  Link: SiteLink<H>;
}) {
  const Icon = link.icon;
  return (
    <Link
      href={link.href}
      aria-current={isActive ? 'page' : undefined}
      className={navEntryClass(isActive)}
      data-testid={`nav-item-${link.id}`}
    >
      <Icon size={24} strokeWidth={1.5} aria-hidden="true" />
      <NavLabel>{link.label}</NavLabel>
      {isActive && <ActiveBar />}
    </Link>
  );
}
