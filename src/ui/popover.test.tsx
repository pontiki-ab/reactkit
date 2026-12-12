import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Popover, PopoverAnchor, PopoverContent } from './popover.js';

describe('Popover', () => {
  it('opens at a virtual anchor', () => {
    const anchor = { current: { getBoundingClientRect: () => new DOMRect(10, 10, 0, 0) } };
    render(
      <Popover open>
        <PopoverAnchor virtualRef={anchor} />
        <PopoverContent>Rate history</PopoverContent>
      </Popover>,
    );
    expect(screen.getByRole('dialog').textContent).toBe('Rate history');
  });
});
