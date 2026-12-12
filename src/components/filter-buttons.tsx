'use client';

import type { LucideIcon } from 'lucide-react';
import { Button } from '../ui/button.js';
import { cn } from '../ui/cn.js';

export interface FilterOption<T extends string> {
  value: T;
  label: string;
  // icon is the icon of a status, for an option that is a status.
  icon?: LucideIcon;
  // count is the number of rows that the option shows.
  count?: number;
}

// FilterButtons is a segmented control. Below md it scrolls sideways inside its own box, so the page
// does not.
export function FilterButtons<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: readonly FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div className="max-w-full max-md:overflow-x-auto">
      <div
        role="group"
        aria-label={label}
        className="inline-flex gap-0.5 rounded-lg border bg-muted p-0.5 md:flex-wrap"
      >
        {options.map((o) => {
          const active = value === o.value;
          const Icon = o.icon;
          return (
            <Button
              key={o.value}
              type="button"
              size="sm"
              variant="ghost"
              className={cn(
                'max-md:min-w-11',
                active
                  ? 'bg-card text-foreground shadow-xs hover:bg-card'
                  : 'text-muted-foreground hover:bg-card/60',
              )}
              aria-pressed={active}
              onClick={() => onChange(o.value)}
            >
              {Icon && <Icon aria-hidden />}
              {o.label}
              {o.count !== undefined && (
                // The space makes the accessible name "Failed 2", not "Failed2".
                <>
                  {' '}
                  <span className="text-muted-foreground tabular-nums">{o.count}</span>
                </>
              )}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
