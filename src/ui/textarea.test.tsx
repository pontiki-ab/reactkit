import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Textarea } from './textarea.js';

describe('Textarea', () => {
  it('renders a multi-line field', () => {
    render(<Textarea aria-label="Note" />);
    expect(screen.getByRole('textbox', { name: 'Note' }).tagName).toBe('TEXTAREA');
  });

  it('grows with its content without rows', () => {
    render(<Textarea aria-label="Note" />);
    expect(screen.getByRole('textbox', { name: 'Note' }).className).toContain(
      'field-sizing-content',
    );
  });

  it('keeps the height of its rows', () => {
    render(<Textarea aria-label="Message" rows={8} />);
    const field = screen.getByRole('textbox', { name: 'Message' });
    expect(field.getAttribute('rows')).toBe('8');
    expect(field.className).not.toContain('field-sizing-content');
  });
});
