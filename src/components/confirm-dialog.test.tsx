import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { ConfirmDialog } from './confirm-dialog.js';

describe('ConfirmDialog', () => {
  it('confirms with the icon of the action, and cancels', () => {
    const onConfirm = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <ConfirmDialog
        open
        onOpenChange={onOpenChange}
        title="Delete SEB?"
        warning="Its products go too."
        confirmLabel="Delete"
        confirmAction="delete"
        onConfirm={onConfirm}
      >
        <p>3 products</p>
      </ConfirmDialog>,
    );

    expect(screen.getByText('3 products')).toBeTruthy();
    const confirm = screen.getByRole('button', { name: 'Delete' });
    expect(confirm.getAttribute('data-variant')).toBe('destructive');
    expect(confirm.querySelector('svg.lucide-trash-2')).toBeTruthy();
    fireEvent.click(confirm);
    expect(onConfirm).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('only explains and closes without a confirm label', () => {
    render(
      <LocaleProvider locale="sv">
        <ConfirmDialog open onOpenChange={() => {}} title="Låst" warning="Posten används." />
      </LocaleProvider>,
    );

    expect(screen.getAllByRole('button').map((b) => b.textContent)).toEqual(['Stäng']);
  });

  it('confirms with the default variant when the action is not destructive', () => {
    render(
      <ConfirmDialog
        open
        onOpenChange={() => {}}
        title="Publish?"
        warning="Readers see it at once."
        confirmLabel="Publish"
        destructive={false}
      />,
    );

    expect(screen.getByRole('button', { name: 'Publish' }).getAttribute('data-variant')).toBe(
      'default',
    );
  });
});
