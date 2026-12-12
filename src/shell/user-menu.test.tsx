import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { DropdownMenuItem } from '../ui/dropdown-menu.js';
import { SidebarProvider } from '../ui/sidebar.js';
import { UserMenu } from './user-menu.js';

describe('UserMenu', () => {
  it('shows the person, the items of the app and Sign out', () => {
    const onSignOut = vi.fn();
    render(
      <LocaleProvider locale="de">
        <SidebarProvider>
          <UserMenu
            name="anna Schmidt"
            email="anna@example.test"
            detail="Admin"
            onSignOut={onSignOut}
          >
            <DropdownMenuItem>Dein Konto</DropdownMenuItem>
          </UserMenu>
        </SidebarProvider>
      </LocaleProvider>,
    );
    const trigger = screen.getByRole('button', { name: 'Konto' });
    expect(trigger.textContent).toContain('A');
    expect(trigger.textContent).toContain('anna@example.test');

    fireEvent.keyDown(trigger, { key: 'Enter' });

    expect(screen.getByText('Admin')).toBeTruthy();
    expect(screen.getAllByRole('menuitem').map((item) => item.textContent)).toEqual([
      'Dein Konto',
      'Ausloggen',
    ]);
    fireEvent.click(screen.getByRole('menuitem', { name: 'Ausloggen' }));
    expect(onSignOut).toHaveBeenCalledTimes(1);
  });
});
