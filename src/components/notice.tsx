import { CircleAlert, CircleCheck, Info, TriangleAlert, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '../ui/cn.js';

export type NoticeTone = 'info' | 'warning' | 'danger' | 'success';

const NOTICE_TONES: Record<NoticeTone, { className: string; icon: LucideIcon }> = {
  info: { className: 'bg-info-soft text-info-strong', icon: Info },
  warning: { className: 'bg-warning-soft text-warning-strong', icon: TriangleAlert },
  danger: { className: 'bg-danger-soft text-danger-strong', icon: CircleAlert },
  success: { className: 'bg-success-soft text-success-strong', icon: CircleCheck },
};

interface NoticeProps {
  tone: NoticeTone;
  title?: ReactNode;
  icon?: LucideIcon;
  action?: ReactNode;
  role?: 'alert' | 'status';
  label?: string;
  id?: string;
  children?: ReactNode;
}

export function Notice({ tone, title, icon, action, role, label, id, children }: NoticeProps) {
  const Icon = icon ?? NOTICE_TONES[tone].icon;
  return (
    <div
      id={id}
      role={role}
      aria-label={label}
      className={cn('flex min-w-0 gap-2 rounded-lg p-3 text-sm', NOTICE_TONES[tone].className)}
    >
      <Icon className="mt-0.5 size-4 shrink-0" aria-hidden />
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-2">
        <div className="flex min-w-0 flex-1 basis-60 flex-col items-start gap-2 [overflow-wrap:anywhere]">
          {title && <p className="font-medium">{title}</p>}
          {children}
        </div>
        {action}
      </div>
    </div>
  );
}
