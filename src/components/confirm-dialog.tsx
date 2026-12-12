'use client';

import type { ReactNode } from 'react';
import { useKitText } from '../locale/index.js';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '../ui/alert-dialog.js';
import { ActionIcon, type ActionName } from './action-icon.js';

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger?: ReactNode;
  title: ReactNode;
  warning: ReactNode;
  // Without confirmLabel the dialog only explains and closes.
  confirmLabel?: ReactNode;
  confirmAction?: ActionName;
  destructive?: boolean;
  disabled?: boolean;
  children?: ReactNode;
  onConfirm?: () => void;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  trigger,
  title,
  warning,
  confirmLabel,
  confirmAction,
  destructive = true,
  disabled = false,
  children,
  onConfirm,
}: ConfirmDialogProps) {
  const t = useKitText();
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      {trigger && <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>}
      <AlertDialogContent className="max-h-[90svh] overflow-y-auto">
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{warning}</AlertDialogDescription>
        </AlertDialogHeader>
        {children && (
          <div className="flex min-w-0 flex-col gap-3 text-left text-sm">{children}</div>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel>{confirmLabel ? t.cancel : t.close}</AlertDialogCancel>
          {confirmLabel && (
            <AlertDialogAction
              variant={destructive ? 'destructive' : 'default'}
              disabled={disabled}
              onClick={onConfirm}
            >
              {confirmAction && <ActionIcon action={confirmAction} />}
              {confirmLabel}
            </AlertDialogAction>
          )}
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
