import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { SiteError } from './error-page.js';

const router = vi.hoisted(() => ({ refresh: vi.fn() }));

vi.mock('next/navigation.js', () => ({ useRouter: () => router }));

describe('SiteError', () => {
  it('logs the error, and renders the page again on Try again', () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const reset = vi.fn();
    const error = new Error('API down');
    render(
      <LocaleProvider locale="sv">
        <SiteError error={error} reset={reset} />
      </LocaleProvider>,
    );
    expect(log).toHaveBeenCalledWith('[segment error]', error);
    expect(
      screen.getByText('Något gick fel när sidan skulle visas. Försök igen om en stund.').className,
    ).toContain('text-destructive-foreground');
    fireEvent.click(screen.getByRole('button', { name: 'Försök igen' }));
    expect(router.refresh).toHaveBeenCalled();
    expect(reset).toHaveBeenCalled();
    log.mockRestore();
  });
});
