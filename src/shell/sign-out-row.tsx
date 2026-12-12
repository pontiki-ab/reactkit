'use client';

import { LogOutIcon } from 'lucide-react';
import { useKitText } from '../locale/index.js';
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '../ui/sidebar.js';

// SignOutRow is a sidebar footer row with Sign out alone, for an app that knows no name or email of
// the signed-in person.
export function SignOutRow({ onSignOut }: { onSignOut: () => void }) {
  const text = useKitText();
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton tooltip={text.signOut} onClick={onSignOut}>
          <LogOutIcon />
          <span>{text.signOut}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
