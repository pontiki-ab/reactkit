import { screen } from '@testing-library/react';
import { CircleX, Hand, LoaderCircle } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import { renderAt } from '../testing/router.js';
import { status, StatusBadge, StatusIcon, TONES } from './status.js';

describe('status', () => {
  it('gives a status the icon of its tone unless it names its own', () => {
    expect(status('Failed', 'danger').icon).toBe(CircleX);
    expect(status('Failed', 'danger').icon).toBe(TONES.danger.icon);
    expect(status('Manual', 'neutral', Hand).icon).toBe(Hand);
  });

  it('turns the icon only when asked', () => {
    expect(status('Running', 'info', LoaderCircle, true).spin).toBe(true);
    expect(status('Done', 'success').spin).toBe(false);
  });
});

describe('StatusBadge', () => {
  it('shows the text in the colours of the tone and turns a running icon', () => {
    const { container } = renderAt(
      <StatusBadge status={status('Running', 'info', LoaderCircle, true)} />,
    );

    expect(screen.getByText('Running').className).toContain('bg-info-soft');
    expect(container.querySelector('svg')?.getAttribute('class')).toContain('animate-spin');
  });
});

describe('StatusIcon', () => {
  it('keeps the text for a screen reader', () => {
    renderAt(<StatusIcon status={status('Failed', 'danger')} hint="Timed out" />);

    expect(screen.getByText('Failed. Timed out').className).toBe('sr-only');
  });
});
