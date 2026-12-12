import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Switch } from './switch.js';

describe('Switch', () => {
  it('turns on on click', () => {
    render(<Switch aria-label="Alerts" />);
    const toggle = screen.getByRole('switch', { name: 'Alerts' });
    fireEvent.click(toggle);
    expect(toggle.getAttribute('aria-checked')).toBe('true');
  });

  it('draws the off track in a colour that stands out from a card', () => {
    render(<Switch aria-label="Alerts" />);
    const toggle = screen.getByRole('switch', { name: 'Alerts' });
    expect(toggle.className).toContain('data-unchecked:bg-muted-foreground');
    expect(toggle.className).not.toContain('bg-input');
  });
});
