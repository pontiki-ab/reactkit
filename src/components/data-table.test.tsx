import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DataTable } from './data-table.js';

describe('DataTable', () => {
  it('shows the column heads and aligns a number column to the right', () => {
    render(
      <DataTable columns={['Bank', { label: 'Rate', align: 'right' }, '']}>
        <tr>
          <td>SEB</td>
          <td>2.5 %</td>
          <td />
        </tr>
      </DataTable>,
    );

    expect(screen.getAllByRole('columnheader').map((th) => th.textContent)).toEqual([
      'Bank',
      'Rate',
      '',
    ]);
    expect(screen.getByRole('columnheader', { name: 'Rate' }).className).toContain('text-right');
    expect(screen.getByRole('cell', { name: 'SEB' })).toBeTruthy();
  });

  it('turns into a list on a phone unless it scrolls', () => {
    const { container, rerender } = render(
      <DataTable columns={['Bank']}>
        <tr>
          <td>SEB</td>
        </tr>
      </DataTable>,
    );
    expect(container.querySelector('table')?.className).toContain('max-md:block');

    rerender(
      <DataTable columns={['Bank']} mobile="scroll">
        <tr>
          <td>SEB</td>
        </tr>
      </DataTable>,
    );
    expect(container.querySelector('table')?.className).toContain('min-w-[40rem]');
  });

  it('wraps the first cell on a phone instead of cutting it off', () => {
    const { container } = render(
      <DataTable columns={['Email']}>
        <tr>
          <td>anna.schmidt.with.a.long.address@example.de</td>
        </tr>
      </DataTable>,
    );

    const list = container.querySelector('table')?.className ?? '';
    expect(list).toContain('max-md:[&_td:first-child]:wrap-anywhere');
    expect(list).not.toContain('truncate');
  });

  it('puts a separator before a cell of line 2 that follows another cell of line 2', () => {
    const { container } = render(
      <DataTable columns={['Joined', 'Name', 'Email', 'Status', 'Role', '']}>
        <tr>
          <td>2026-12-01</td>
          <td>Anna Schmidt</td>
          <td>anna@example.de</td>
          <td data-status>Active</td>
          <td data-label="Role">Admin</td>
          <td>
            <button>Edit</button>
          </td>
        </tr>
      </DataTable>,
    );

    const list = container.querySelector('table')?.className ?? '';
    const variant = list.match(/max-md:\[(&_td[^\s]*~td[^\s]*)\]:border-l/)?.[1];
    expect(variant).toBeDefined();
    const selector = variant!.replaceAll('_', ' ').replace('&', ':scope');
    const separated = [...container.querySelector('table')!.querySelectorAll(selector)];
    expect(separated.map((cell) => cell.textContent)).toEqual(['anna@example.de', 'Admin']);
  });

  it('hides the separator of a cell that starts a wrapped line', () => {
    const { container } = render(
      <DataTable columns={['Name', 'Email', 'Seats']}>
        <tr>
          <td>Anna Schmidt</td>
          <td>anna@example.de</td>
          <td data-label="Seats">12</td>
        </tr>
      </DataTable>,
    );

    const list = container.querySelector('table')?.className ?? '';
    expect(list).toContain('max-md:[&_tr]:[clip-path:polygon(0.75rem_0,');
    expect(list).toMatch(/max-md:\[&_td[^\s]*~td[^\s]*\]:-ml-px/);
  });
});
