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
});
