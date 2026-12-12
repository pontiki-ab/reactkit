import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Checkbox } from './checkbox.js';

describe('Checkbox', () => {
  it('checks on click', () => {
    render(<Checkbox aria-label="Agree" />);
    const box = screen.getByRole('checkbox', { name: 'Agree' });
    fireEvent.click(box);
    expect(box.getAttribute('aria-checked')).toBe('true');
  });
});
