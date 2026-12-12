import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Separator } from './separator.js';

describe('Separator', () => {
  it('renders a vertical line', () => {
    const { container } = render(<Separator orientation="vertical" />);
    const line = container.querySelector('[data-slot="separator"]');
    expect(line?.getAttribute('data-orientation')).toBe('vertical');
  });
});
