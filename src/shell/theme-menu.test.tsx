import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { SidebarProvider } from '../ui/sidebar.js';
import { TooltipProvider } from '../ui/tooltip.js';
import { ThemeMenu } from './theme-menu.js';

describe('ThemeMenu', () => {
  afterEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('shows the choice and stores a new one', () => {
    render(
      <LocaleProvider locale="sv">
        <TooltipProvider>
          <SidebarProvider>
            <ThemeMenu storageKey="test.theme" />
          </SidebarProvider>
        </TooltipProvider>
      </LocaleProvider>,
    );
    const trigger = screen.getByRole('button', { name: 'Tema: System' });

    fireEvent.keyDown(trigger, { key: 'Enter' });
    fireEvent.click(screen.getByRole('menuitemradio', { name: 'Mörkt' }));

    expect(localStorage.getItem('test.theme')).toBe('dark');
    expect(screen.getByRole('button', { name: 'Tema: Mörkt' })).toBeTruthy();
  });
});
