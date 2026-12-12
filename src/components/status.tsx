import {
  CircleCheck,
  CircleMinus,
  CircleX,
  Info,
  TriangleAlert,
  type LucideIcon,
} from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip.js';
import { cn } from '../ui/cn.js';

export type StatusTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

// badge colours a badge or an icon square, text an icon alone, and dot a small square of a run strip.
export const TONES: Record<
  StatusTone,
  { badge: string; text: string; dot: string; icon: LucideIcon }
> = {
  success: {
    badge: 'bg-success-soft text-success-strong',
    text: 'text-success-strong',
    dot: 'bg-success-strong',
    icon: CircleCheck,
  },
  warning: {
    badge: 'bg-warning-soft text-warning-strong',
    text: 'text-warning-strong',
    dot: 'bg-warning-strong',
    icon: TriangleAlert,
  },
  danger: {
    badge: 'bg-danger-soft text-danger-strong',
    text: 'text-danger-strong',
    dot: 'bg-danger-strong',
    icon: CircleX,
  },
  info: {
    badge: 'bg-info-soft text-info-strong',
    text: 'text-info-strong',
    dot: 'bg-info-strong',
    icon: Info,
  },
  neutral: {
    badge: 'bg-muted text-muted-foreground',
    text: 'text-muted-foreground',
    dot: 'bg-muted-foreground/50',
    icon: CircleMinus,
  },
};

export interface Status {
  label: string;
  tone: StatusTone;
  icon: LucideIcon;
  // spin turns the icon, for a run that still runs.
  spin: boolean;
}

// status builds a Status. Without an icon it takes the icon of its tone.
export function status(
  label: string,
  tone: StatusTone,
  icon = TONES[tone].icon,
  spin = false,
): Status {
  return { label, tone, icon, spin };
}

// StatusBadge shows a status as its icon and text in the colours of its tone. hint adds a tooltip.
export function StatusBadge({ status, hint }: { status: Status; hint?: string }) {
  const Icon = status.icon;
  const badge = (
    <span
      className={cn(
        'inline-flex h-5 w-fit shrink-0 items-center gap-1 rounded-md px-1.5 text-xs font-medium whitespace-nowrap',
        TONES[status.tone].badge,
      )}
    >
      <Icon className={cn('size-3', status.spin && 'animate-spin')} aria-hidden />
      {status.label}
    </span>
  );
  if (!hint) return badge;
  return (
    <Tooltip>
      <TooltipTrigger asChild>{badge}</TooltipTrigger>
      <TooltipContent>{hint}</TooltipContent>
    </Tooltip>
  );
}

// StatusIcon shows a status as its icon alone, for a cell too narrow for text. The text sits in the
// tooltip and in a span that only a screen reader reads.
export function StatusIcon({ status, hint }: { status: Status; hint?: string }) {
  const Icon = status.icon;
  const text = hint ? `${status.label}. ${hint}` : status.label;
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className={cn('inline-flex shrink-0', TONES[status.tone].text)}>
          <Icon className={cn('size-4', status.spin && 'animate-spin')} aria-hidden />
          <span className="sr-only">{text}</span>
        </span>
      </TooltipTrigger>
      <TooltipContent>{text}</TooltipContent>
    </Tooltip>
  );
}
