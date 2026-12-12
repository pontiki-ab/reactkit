import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LoadFailed } from './load-failed.js';

describe('LoadFailed', () => {
  it('shows the text of the caller', () => {
    render(<LoadFailed message="Cannot load your account. Reload the page." />);

    expect(screen.getByRole('alert').textContent).toBe(
      'Cannot load your account. Reload the page.',
    );
  });
});
