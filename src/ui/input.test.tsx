import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Input } from './input.js';

describe('Input', () => {
  it('renders a text field', () => {
    render(<Input aria-label="Name" defaultValue="Ada" />);
    expect(screen.getByRole('textbox', { name: 'Name' })).toHaveProperty('value', 'Ada');
  });
});
