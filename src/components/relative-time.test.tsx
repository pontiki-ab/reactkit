import { render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '../locale/index.js';
import { RelativeTime } from './relative-time.js';

describe('RelativeTime', () => {
  afterEach(() => vi.useRealTimers());

  it('shows the time since the timestamp in the language of the provider', () => {
    vi.useFakeTimers({ now: new Date('2026-12-09T12:00:00Z') });
    render(
      <LocaleProvider locale="sv">
        <RelativeTime at="2026-12-09T09:00:00Z" />
      </LocaleProvider>,
    );

    const time = screen.getByText('för 3 timmar sedan');
    expect(time.getAttribute('datetime')).toBe('2026-12-09T09:00:00Z');
    expect(time.getAttribute('title')).toContain('2026');
  });
});
