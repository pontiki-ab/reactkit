import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Textarea } from './textarea.js';

describe('Textarea', () => {
  it('renders a multi-line field', () => {
    render(<Textarea aria-label="Note" />);
    expect(screen.getByRole('textbox', { name: 'Note' }).tagName).toBe('TEXTAREA');
  });
});
