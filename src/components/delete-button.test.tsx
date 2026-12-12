import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { toast } from 'sonner';
import { describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { TooltipProvider } from '../ui/tooltip.js';
import { DeleteButton } from './delete-button.js';

vi.mock('sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

describe('DeleteButton', () => {
  it('asks, deletes, shows one toast with the name of the thing and calls onDeleted', async () => {
    const onDeleted = vi.fn();
    render(
      <DeleteButton
        what="rate window"
        warning="This cannot be undone."
        delete={() => Promise.resolve()}
        onDeleted={onDeleted}
      />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(await screen.findByText('Delete this rate window?')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Delete rate window' }));

    await waitFor(() => expect(onDeleted).toHaveBeenCalledTimes(1));
    expect(toast.success).toHaveBeenCalledWith('Rate window deleted.');
  });

  it('names the thing on the icon-only button of a table row and asks before it deletes', async () => {
    const remove = vi.fn(() => Promise.resolve());
    render(
      <TooltipProvider>
        <DeleteButton
          what="user"
          warning="The user can no longer sign in."
          delete={remove}
          onDeleted={() => undefined}
          iconOnly
        />
      </TooltipProvider>,
    );

    const button = screen.getByRole('button', { name: 'Delete user' });
    expect(button.textContent).toBe('');
    fireEvent.click(button);
    expect(await screen.findByText('The user can no longer sign in.')).toBeTruthy();
    expect(remove).not.toHaveBeenCalled();
  });

  it('speaks the language of the locale', async () => {
    render(
      <LocaleProvider locale="de">
        <DeleteButton
          what="Kunde"
          warning="Das lässt sich nicht rückgängig machen."
          delete={() => Promise.resolve()}
          onDeleted={() => undefined}
        />
      </LocaleProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Löschen' }));
    expect(await screen.findByText('Kunde löschen?')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Kunde löschen' })).toBeTruthy();
  });

  it('shows no success and calls no onDeleted when the delete fails', async () => {
    vi.mocked(toast.success).mockClear();
    const remove = vi.fn(() => Promise.reject(new Error('refused')));
    const onDeleted = vi.fn();
    render(<DeleteButton what="user" warning="Gone." delete={remove} onDeleted={onDeleted} />);

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Delete user' }));

    await waitFor(() => expect(remove).toHaveBeenCalledTimes(1));
    expect(onDeleted).not.toHaveBeenCalled();
    expect(toast.success).not.toHaveBeenCalled();
  });
});
