import type { ReactNode } from 'react';
import { cn } from '../ui/cn.js';

// Below md each row becomes a list row. Line 1 holds the first cell, the cell with data-status, and
// the last cell when it has no data-label. Line 2 holds the other cells in small text. A cell there
// with data-label shows "Label: value". The flex order moves the cells of line 1 to the front, and
// the ::after of the row breaks the line after them. The first cell wraps anywhere, so a long email
// address stays whole. A cell of line 2 that follows another cell of line 2 starts with a border, so
// two values never read as one. The border sits 1px left of the cell. The clip-path of the row
// cuts everything left of the row padding, except the row's bottom border, so a cell that starts a
// wrapped line shows no border at the edge.
const listClass = [
  'max-md:block max-md:[&_tbody]:block max-md:[&_thead]:hidden',
  'max-md:[&_tr]:flex max-md:[&_tr]:flex-wrap max-md:[&_tr]:items-center max-md:[&_tr]:gap-x-3 max-md:[&_tr]:gap-y-0.5 max-md:[&_tr]:border-b max-md:[&_tr]:px-3 max-md:[&_tr]:py-2.5 max-md:[&_tr:last-child]:border-b-0',
  'max-md:[&_tr]:[clip-path:polygon(0.75rem_0,100%_0,100%_100%,0_100%,0_calc(100%-1px),0.75rem_calc(100%-1px))]',
  'max-md:[&_tr]:after:order-1 max-md:[&_tr]:after:basis-full max-md:[&_tr]:after:content-[""]',
  'max-md:[&_td]:order-2 max-md:[&_td]:flex max-md:[&_td]:flex-wrap max-md:[&_td]:items-center max-md:[&_td]:gap-1 max-md:[&_td]:p-0 max-md:[&_td]:text-left max-md:[&_td]:text-xs max-md:[&_td]:text-muted-foreground max-md:[&_td:empty]:hidden',
  'max-md:[&_td[data-label]]:before:content-[attr(data-label)_":"]',
  'max-md:[&_td:first-child]:order-0 max-md:[&_td:first-child]:block max-md:[&_td:first-child]:min-w-0 max-md:[&_td:first-child]:flex-1 max-md:[&_td:first-child]:wrap-anywhere max-md:[&_td:first-child]:text-sm max-md:[&_td:first-child]:font-medium max-md:[&_td:first-child]:text-foreground max-md:[&_td[data-label]:first-child]:before:content-none',
  'max-md:[&_td:not(:first-child):not([data-status]):not(:empty)~td:not([data-status]):not(:empty):not(:last-child:not([data-label]))]:-ml-px max-md:[&_td:not(:first-child):not([data-status]):not(:empty)~td:not([data-status]):not(:empty):not(:last-child:not([data-label]))]:border-l max-md:[&_td:not(:first-child):not([data-status]):not(:empty)~td:not([data-status]):not(:empty):not(:last-child:not([data-label]))]:pl-3',
  'max-md:[&_td:last-child:not([data-label])]:order-1 max-md:[&_td:last-child:not([data-label])]:text-sm',
  'max-md:[&_td[data-status]]:order-1 max-md:[&_td[data-status]]:text-sm',
].join(' ');

// A wide table of numbers keeps its columns on a phone. It scrolls sideways, and the first column
// stays in view.
const scrollClass = [
  'min-w-[40rem]',
  '[&_td:first-child]:sticky [&_td:first-child]:left-0 [&_td:first-child]:z-1 [&_td:first-child]:bg-card',
  '[&_th:first-child]:sticky [&_th:first-child]:left-0 [&_th:first-child]:z-1 [&_th:first-child]:bg-card [&_th:first-child]:bg-linear-to-r [&_th:first-child]:from-muted/50 [&_th:first-child]:to-muted/50',
].join(' ');

export type Column = string | { label: ReactNode; align?: 'right' };

interface DataTableProps {
  columns: Column[];
  // scroll keeps the table on a phone. Use it when a reader compares 4 or more number or date
  // columns.
  mobile?: 'list' | 'scroll';
  children: ReactNode;
}

export function DataTable({ columns, mobile = 'list', children }: DataTableProps) {
  return (
    <div className="relative overflow-x-auto rounded-xl border bg-card">
      <table
        className={cn(
          'w-full border-collapse text-sm tabular-nums',
          mobile === 'list' ? listClass : scrollClass,
        )}
      >
        <thead className="bg-muted/50">
          <tr className="border-b text-left text-xs text-muted-foreground">
            {columns.map((column, i) => {
              const label = typeof column === 'string' ? column : column.label;
              const align = typeof column === 'string' || !column.align ? '' : 'text-right';
              return label ? (
                <th key={i} className={cn('px-3 py-2 font-medium', align)}>
                  {label}
                </th>
              ) : (
                <th key={i} className="px-3 py-2" />
              );
            })}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
