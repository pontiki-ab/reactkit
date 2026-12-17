import type { ComponentProps } from 'react';
import { cn } from '../ui/cn.js';

export interface SelectOption {
  value: string;
  label: string;
}

type NativeSelectProps = ComponentProps<'select'> & {
  // options renders one option per entry. Without it the children are the options.
  options?: readonly SelectOption[];
};

// NativeSelect is the select of the browser in the style of Input. A phone shows its own picker for
// it, and a test drives it with fireEvent.change.
export function NativeSelect({ options, className, children, ...props }: NativeSelectProps) {
  return (
    <select
      className={cn(
        'h-9 w-full rounded-lg border border-input bg-transparent px-2 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50 max-md:h-11 md:text-sm dark:bg-input/30',
        className,
      )}
      {...props}
    >
      {options
        ? options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))
        : children}
    </select>
  );
}
