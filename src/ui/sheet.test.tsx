import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { Sheet, SheetContent, SheetDescription, SheetTitle } from './sheet.js';

describe('Sheet', () => {
  it('opens on the chosen side with a close label in the locale', () => {
    render(
      <LocaleProvider locale="de">
        <Sheet open>
          <SheetContent side="left">
            <SheetTitle>Filter</SheetTitle>
            <SheetDescription>Grenzt die Liste ein.</SheetDescription>
          </SheetContent>
        </Sheet>
      </LocaleProvider>,
    );
    const sheet = screen.getByRole('dialog', { name: 'Filter' });
    expect(sheet.getAttribute('data-side')).toBe('left');
    expect(screen.getByRole('button', { name: 'Schließen' })).toBeTruthy();
  });
});
