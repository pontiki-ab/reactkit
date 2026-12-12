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

  it.each([
    ['left', undefined, ['w-3/4', 'sm:max-w-sm']],
    ['right', 'w-72 sm:max-w-md', ['w-72', 'sm:max-w-md']],
    ['bottom', undefined, []],
  ] as const)('on the %s side with class %s has the width classes %j', (side, className, want) => {
    render(
      <Sheet open>
        <SheetContent side={side} className={className}>
          <SheetTitle>Filter</SheetTitle>
          <SheetDescription>Narrows the list.</SheetDescription>
        </SheetContent>
      </Sheet>,
    );
    const classes = screen.getByRole('dialog').className.split(' ');

    expect(classes.filter((c) => /^(sm:)?(max-)?w-/.test(c))).toEqual(want);
  });
});
