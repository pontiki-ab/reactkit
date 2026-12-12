import type { ComponentProps } from 'react';
import { cn } from '../ui/cn.js';
import { Input } from '../ui/input.js';
import { ActionIcon } from './action-icon.js';

type SearchInputProps = Omit<ComponentProps<typeof Input>, 'type'> & { 'aria-label': string };

// SearchInput is a search field with the search icon inside it. aria-label names what it searches.
// className goes on the wrapper, so it sets the width of the field.
export function SearchInput({ className, ...props }: SearchInputProps) {
  return (
    <div className={cn('relative', className)}>
      <span className="pointer-events-none absolute top-1/2 left-3 flex -translate-y-1/2 text-muted-foreground [&>svg]:size-4">
        <ActionIcon action="search" />
      </span>
      <Input type="search" className="pl-9" {...props} />
    </div>
  );
}
