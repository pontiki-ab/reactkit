import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from './button.js';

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
});
