// Class strings for the plain elements that pages style themselves: a native input, a card, a table
// row and cell, and a link.
export const inputClass =
  'w-full min-w-0 rounded-lg border border-input bg-transparent px-2.5 py-1.5 text-base outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm dark:bg-input/30 max-md:min-h-11';

export const cardClass =
  'flex flex-col gap-3 rounded-xl border bg-card p-4 text-sm text-card-foreground shadow-xs md:p-5';

export const rowClass = 'border-b last:border-b-0';
export const cellClass = 'px-3 py-2.5 align-middle';

export const linkClass = 'font-medium text-primary underline underline-offset-4';
export const linkButtonClass = 'font-medium text-primary hover:underline underline-offset-4';
