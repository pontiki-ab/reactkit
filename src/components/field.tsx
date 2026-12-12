import type { ReactNode } from 'react';
import { cn } from '../ui/cn.js';

interface FieldProps {
  label: ReactNode;
  className?: string;
  hint?: ReactNode;
  error?: string;
  children: ReactNode;
}

// Field wraps one input in its label, so a click on the label focuses the input. An error replaces
// the hint.
export function Field({ label, className, hint, error, children }: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        {label}
        <span className="contents font-normal">{children}</span>
      </label>
      {hint && !error && <span className="text-xs text-muted-foreground">{hint}</span>}
      {error && (
        <span role="alert" className="text-xs text-destructive">
          {error}
        </span>
      )}
    </div>
  );
}
