import { render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ObfuscatedEmail } from './obfuscated-email.js';

describe('ObfuscatedEmail', () => {
  it('leaves the address out of the server HTML', () => {
    expect(renderToString(<ObfuscatedEmail user="user" domain="example.test" />)).not.toContain(
      'example.test',
    );
  });

  it('renders a mailto link in the browser', () => {
    render(<ObfuscatedEmail user="user" domain="example.test" className="hover:text-white" />);
    const link = screen.getByRole('link', { name: 'user@example.test' });
    expect(link.getAttribute('href')).toBe('mailto:user@example.test');
    expect(link.className).toBe('underline underline-offset-2 hover:text-white');
  });
});
