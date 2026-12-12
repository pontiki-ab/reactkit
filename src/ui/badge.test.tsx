import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from './badge.js';

describe('Badge', () => {
  it.each(['neutral', 'info', 'success', 'warning', 'danger', 'violet'] as const)(
    'renders the %s tone with its soft and strong colours',
    (tone) => {
      render(<Badge variant={tone}>{tone}</Badge>);
      const badge = screen.getByText(tone);
      expect(badge.className).toContain(`bg-${tone}-soft`);
      expect(badge.className).toContain(`text-${tone}-strong`);
    },
  );
});
