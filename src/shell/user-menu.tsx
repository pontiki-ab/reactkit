'use client';

import type { ReactNode } from 'react';
import { ChevronsUpDownIcon, LogOutIcon } from 'lucide-react';
import { useKitText } from '../locale/index.js';
import { Avatar, AvatarFallback } from '../ui/avatar.js';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu.js';
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from '../ui/sidebar.js';

interface UserMenuProps {
  name: string;
  email: string;
  // detail adds a line in the open menu, such as the role.
  detail?: string;
  // children are menu items above Sign out, such as a link to the account page or ThemeMenuItems.
  children?: ReactNode;
  onSignOut: () => void;
}

// UserMenu is the sidebar footer row of the signed-in person. It opens a menu that ends with Sign out.
export function UserMenu({ name, email, detail, children, onSignOut }: UserMenuProps) {
  const text = useKitText();
  const { isMobile } = useSidebar();

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton size="lg" aria-label={text.account}>
              <Avatar>
                <AvatarFallback>{name.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <span className="flex min-w-0 flex-1 flex-col leading-tight">
                <span className="truncate font-medium">{name}</span>
                <span className="truncate text-xs text-muted-foreground">{email}</span>
              </span>
              <ChevronsUpDownIcon className="ml-auto" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--radix-dropdown-menu-trigger-width) min-w-60"
            side={isMobile ? 'top' : 'right'}
            align="end"
          >
            <DropdownMenuLabel className="font-normal">
              <span className="block truncate font-medium">{name}</span>
              <span className="block truncate text-xs text-muted-foreground">{email}</span>
              {detail && (
                <span className="block truncate text-xs text-muted-foreground">{detail}</span>
              )}
            </DropdownMenuLabel>
            {children && (
              <>
                <DropdownMenuSeparator />
                {children}
              </>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={onSignOut}>
              <LogOutIcon />
              {text.signOut}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
