import { render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PencilIcon } from 'lucide-react';
import { describe, expect, it } from 'vitest';
import { Button } from './button.js';

// The selector of the unsized-svg variant in theme.css.
const theme = readFileSync(join(import.meta.dirname, '../theme.css'), 'utf8');
const unsizedSvg = /@custom-variant unsized-svg \{\s*& (svg:not\(.*\)) \{/.exec(theme)![1];

describe('Button', () => {
  it('uses the hover token, not an opacity modifier', () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button.className).toContain('hover:bg-primary-hover');
    expect(button.getAttribute('data-slot')).toBe('button');
  });

  it('disables the button and shows a spinner while loading', () => {
    render(<Button loading>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toHaveProperty('disabled', true);
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.querySelector('svg.animate-spin')).not.toBeNull();
  });

  it('marks a loading link as disabled', () => {
    render(
      <Button asChild loading>
        <a href="/x">Open</a>
      </Button>,
    );
    expect(screen.getByRole('link', { name: 'Open' }).getAttribute('aria-disabled')).toBe('true');
  });

  it('gives the icon size only to an SVG without a size class', () => {
    render(
      <Button>
        <PencilIcon data-testid="icon" />
        <svg data-testid="flag" viewBox="0 0 16 10" className="h-3.5 w-auto" />
        <svg data-testid="sized" className="size-6" />
        Svenska
      </Button>,
    );
    expect(screen.getByRole('button').className).toContain('unsized-svg:size-4');
    const unsized = `[data-slot="button"] ${unsizedSvg}`;
    expect(screen.getByTestId('icon').matches(unsized)).toBe(true);
    expect(screen.getByTestId('flag').matches(unsized)).toBe(false);
    expect(screen.getByTestId('sized').matches(unsized)).toBe(false);
  });
});
