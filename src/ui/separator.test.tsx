import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Separator } from './separator.js';

describe('Separator', () => {
  it('renders a vertical line', () => {
    const { container } = render(<Separator orientation="vertical" />);
    const line = container.querySelector('[data-slot="separator"]');
    expect(line?.getAttribute('data-orientation')).toBe('vertical');
  });

  it('stretches a vertical separator only when the caller sets no height', () => {
    const { container } = render(
      <>
        <Separator orientation="vertical" />
        <Separator orientation="vertical" className="mx-1 h-5" />
      </>,
    );
    const [stretched, sized] = container.querySelectorAll('[data-slot="separator"]');
    const hasHeight = "[class*=' h-']";
    expect(stretched.className).toContain("data-vertical:not-[[class*='_h-']]:self-stretch");
    expect(stretched.matches(hasHeight)).toBe(false);
    expect(sized.matches(hasHeight)).toBe(true);
  });
});
