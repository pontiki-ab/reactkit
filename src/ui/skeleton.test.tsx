import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Skeleton } from './skeleton.js';

describe('Skeleton', () => {
  it('renders a pulsing block', () => {
    const { container } = render(<Skeleton className="h-4" />);
    expect(container.querySelector('[data-slot="skeleton"]')?.className).toContain('animate-pulse');
  });
});
