import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { NativeSelect } from './native-select.js';

describe('NativeSelect', () => {
  it('renders the options it gets and reports a change', () => {
    const onChange = vi.fn();
    render(
      <NativeSelect
        aria-label="Kind"
        value="fixed"
        onChange={(e) => onChange(e.target.value)}
        options={[
          { value: 'fixed', label: 'Fixed' },
          { value: 'variable', label: 'Variable' },
        ]}
      />,
    );

    const select = screen.getByRole('combobox', { name: 'Kind' });
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['Fixed', 'Variable']);
    fireEvent.change(select, { target: { value: 'variable' } });
    expect(onChange).toHaveBeenCalledWith('variable');
  });

  it('takes its options as children', () => {
    render(
      <NativeSelect aria-label="Role" defaultValue="admin">
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </NativeSelect>,
    );

    expect((screen.getByRole('combobox', { name: 'Role' }) as HTMLSelectElement).value).toBe(
      'admin',
    );
  });

  it('looks disabled when it is disabled', () => {
    render(
      <NativeSelect aria-label="Role" disabled>
        <option value="admin">Admin</option>
      </NativeSelect>,
    );

    const select = screen.getByRole('combobox', { name: 'Role' }) as HTMLSelectElement;
    expect(select.disabled).toBe(true);
    expect(select.classList.contains('disabled:cursor-not-allowed')).toBe(true);
    expect(select.classList.contains('disabled:opacity-50')).toBe(true);
  });
});
