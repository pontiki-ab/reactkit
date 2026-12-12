'use client';

import { MonitorIcon, MoonIcon, SunIcon, type LucideIcon } from 'lucide-react';
import { useKitText, type KitText } from '../locale/index.js';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu.js';
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from '../ui/sidebar.js';
import { setTheme, useTheme, type ThemeChoice } from './theme.js';

const THEMES: { value: ThemeChoice; label: keyof KitText; icon: LucideIcon }[] = [
  { value: 'light', label: 'themeLight', icon: SunIcon },
  { value: 'dark', label: 'themeDark', icon: MoonIcon },
  { value: 'system', label: 'themeSystem', icon: MonitorIcon },
];

function isThemeChoice(value: string): value is ThemeChoice {
  return THEMES.some((theme) => theme.value === value);
}

// ThemeMenuItems is the theme choice inside a dropdown menu, such as the UserMenu.
export function ThemeMenuItems({ storageKey }: { storageKey: string }) {
  const text = useKitText();
  const theme = useTheme(storageKey);
  return (
    <>
      <DropdownMenuLabel className="text-xs text-muted-foreground">{text.theme}</DropdownMenuLabel>
      <DropdownMenuRadioGroup
        value={theme}
        onValueChange={(value) => {
          if (isThemeChoice(value)) setTheme(storageKey, value);
        }}
      >
        {THEMES.map(({ value, label, icon: Icon }) => (
          <DropdownMenuRadioItem key={value} value={value}>
            <Icon />
            {text[label]}
          </DropdownMenuRadioItem>
        ))}
      </DropdownMenuRadioGroup>
    </>
  );
}

// ThemeMenu is a sidebar row that opens the theme choice, for an app without a UserMenu.
export function ThemeMenu({ storageKey }: { storageKey: string }) {
  const text = useKitText();
  const { isMobile } = useSidebar();
  const theme = useTheme(storageKey);
  const current = THEMES.find((t) => t.value === theme) ?? THEMES[2];

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton tooltip={text.theme}>
              <current.icon />
              <span>
                {text.theme}: {text[current.label]}
              </span>
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent side={isMobile ? 'top' : 'right'} align="end" className="min-w-40">
            <ThemeMenuItems storageKey={storageKey} />
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
