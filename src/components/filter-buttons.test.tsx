import { fireEvent, render, screen } from '@testing-library/react';
import { CircleX } from 'lucide-react';
import { describe, expect, it, vi } from 'vitest';
import { FilterButtons } from './filter-buttons.js';

describe('FilterButtons', () => {
  it('marks the chosen option, shows the counts and reports a click', () => {
    const onChange = vi.fn();
    const { container } = render(
      <FilterButtons
        label="Status"
        value="all"
        onChange={onChange}
        options={[
          { value: 'all', label: 'All', count: 12 },
          { value: 'failed', label: 'Failed', icon: CircleX, count: 2 },
        ]}
      />,
    );

    expect(screen.getByRole('group', { name: 'Status' })).toBeTruthy();
    const all = screen.getByRole('button', { name: 'All 12' });
    expect(all.getAttribute('aria-pressed')).toBe('true');
    expect(container.querySelector('svg.lucide-circle-x')).toBeTruthy();

    fireEvent.click(screen.getByRole('button', { name: 'Failed 2' }));
    expect(onChange).toHaveBeenCalledWith('failed');
  });
});
