import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { LoadFailed } from './load-failed.js';
import { PageSkeleton } from './page-skeleton.js';

describe('PageSkeleton', () => {
  it('shows a loading state, and the failure text when the load failed', () => {
    const { rerender } = render(<PageSkeleton />);
    expect(screen.getByRole('status', { name: 'Loading' })).toBeTruthy();

    rerender(<PageSkeleton failed />);
    expect(screen.getByRole('alert').textContent).toBe('Cannot load this page. Reload the page.');
  });

  it('speaks the language of the provider', () => {
    render(
      <LocaleProvider locale="de">
        <PageSkeleton />
        <LoadFailed />
      </LocaleProvider>,
    );

    expect(screen.getByRole('status', { name: 'Wird geladen' })).toBeTruthy();
    expect(screen.getByRole('alert').textContent).toBe('Laden fehlgeschlagen. Lade die Seite neu.');
  });
});
