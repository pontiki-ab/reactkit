'use client';

import type { ComponentType, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useKitText } from '../locale/index.js';
import {
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '../ui/sidebar.js';

export interface NavItem {
  path: string;
  label: string;
  icon: ComponentType;
  // badge sits at the end of the row, such as a SidebarMenuBadge with a count.
  badge?: ReactNode;
}

export interface NavGroup {
  label?: string;
  items: NavItem[];
}

// activePath returns the longest path that holds the page, so /news/tags wins over /news on
// /news/tags/12. The path / holds only the page /.
export function activePath(pathname: string, paths: string[]): string | undefined {
  const holds = (path: string) =>
    path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(`${path}/`);
  return paths.filter(holds).sort((a, b) => b.length - a.length)[0];
}

// SidebarNav is the main menu of the sidebar. Tight groups keep 20 items on a screen 900 px high.
export function SidebarNav({ groups }: { groups: NavGroup[] }) {
  const { pathname } = useLocation();
  const text = useKitText();
  const active = activePath(
    pathname,
    groups.flatMap((group) => group.items.map((item) => item.path)),
  );

  return (
    <SidebarContent aria-label={text.mainMenu}>
      {groups.map((group) => (
        <SidebarGroup key={group.label ?? group.items[0]?.path} className="py-0">
          {group.label && <SidebarGroupLabel className="h-7">{group.label}</SidebarGroupLabel>}
          <SidebarMenu>
            {group.items.map((item) => (
              <NavLink key={item.path} item={item} active={item.path === active} />
            ))}
          </SidebarMenu>
        </SidebarGroup>
      ))}
    </SidebarContent>
  );
}

function NavLink({ item, active }: { item: NavItem; active: boolean }) {
  const { setOpenMobile } = useSidebar();
  const Icon = item.icon;

  return (
    <SidebarMenuItem>
      <SidebarMenuButton asChild isActive={active} tooltip={item.label}>
        <Link
          to={item.path}
          aria-current={active ? 'page' : undefined}
          onClick={() => setOpenMobile(false)}
        >
          <Icon />
          <span>{item.label}</span>
        </Link>
      </SidebarMenuButton>
      {item.badge}
    </SidebarMenuItem>
  );
}
