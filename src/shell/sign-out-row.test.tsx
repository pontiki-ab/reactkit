import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { SidebarProvider } from '../ui/sidebar.js';
import { TooltipProvider } from '../ui/tooltip.js';
import { SignOutRow } from './sign-out-row.js';

describe('SignOutRow', () => {
  it('signs out on a click', () => {
    const onSignOut = vi.fn();
    render(
      <LocaleProvider locale="de">
        <TooltipProvider>
          <SidebarProvider>
            <SignOutRow onSignOut={onSignOut} />
          </SidebarProvider>
        </TooltipProvider>
      </LocaleProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Ausloggen' }));

    expect(onSignOut).toHaveBeenCalledTimes(1);
  });
});
