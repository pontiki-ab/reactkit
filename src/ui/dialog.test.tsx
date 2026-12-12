import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from './dialog.js';

describe('Dialog', () => {
  it('labels the close button in the locale', () => {
    render(
      <LocaleProvider locale="sv">
        <Dialog open>
          <DialogContent>
            <DialogTitle>Ta bort</DialogTitle>
            <DialogDescription>Raden försvinner.</DialogDescription>
          </DialogContent>
        </Dialog>
      </LocaleProvider>,
    );
    expect(screen.getByRole('dialog', { name: 'Ta bort' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Stäng' })).toBeTruthy();
  });
});
