import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ResponsiveDialog } from './responsive-dialog.js';

function stubPhone() {
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (query) =>
      ({
        matches: query === '(max-width: 767px)',
        media: query,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
      }) as unknown as MediaQueryList,
  );
}

function renderDialog(onClose = () => {}) {
  return render(
    <ResponsiveDialog
      open
      onClose={onClose}
      title="Invite a member"
      description="They get an email."
      footer={<button type="button">Send</button>}
      size="lg"
      data-testid="invite"
    >
      <p>Email address</p>
    </ResponsiveDialog>,
  );
}

describe('ResponsiveDialog', () => {
  afterEach(() => vi.restoreAllMocks());

  it('opens a dialog of the chosen width on a desktop, and closes', () => {
    const onClose = vi.fn();
    renderDialog(onClose);

    const content = screen.getByTestId('invite');
    expect(content.getAttribute('data-slot')).toBe('dialog-content');
    expect(content.className).toContain('sm:max-w-3xl');
    expect(screen.getByRole('dialog', { name: 'Invite a member' })).toBeTruthy();
    expect(screen.getByText('They get an email.')).toBeTruthy();
    expect(screen.getByText('Email address')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Send' })).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('opens a drawer on a phone', () => {
    stubPhone();
    renderDialog();

    const content = screen.getByTestId('invite');
    expect(content.getAttribute('data-slot')).toBe('drawer-content');
    expect(screen.getByRole('dialog', { name: 'Invite a member' })).toBeTruthy();
    expect(screen.getByText('Email address')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Send' })).toBeTruthy();
  });

  it('fills the screen of a phone when tall', () => {
    stubPhone();
    render(
      <ResponsiveDialog open onClose={() => {}} title="Image" tall data-testid="image">
        <p>Picture</p>
      </ResponsiveDialog>,
    );

    expect(screen.getByTestId('image').className).toContain('h-[95svh]');
  });

  it('renders nothing while closed', () => {
    render(
      <ResponsiveDialog open={false} onClose={() => {}} title="Hidden">
        <p>Body</p>
      </ResponsiveDialog>,
    );

    expect(screen.queryByText('Body')).toBeNull();
  });
});
