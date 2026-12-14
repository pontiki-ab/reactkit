'use client';

import type { ReactNode } from 'react';
import { useIsMobile } from '../hooks/use-media-query.js';
import { cn } from '../ui/cn.js';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog.js';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '../ui/drawer.js';

const WIDTHS = { sm: 'sm:max-w-sm', md: 'sm:max-w-lg', lg: 'sm:max-w-3xl' };

interface ResponsiveDialogProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  // size sets the width on a desktop: 24rem, 32rem or 48rem.
  size?: 'sm' | 'md' | 'lg';
  // tall fills the screen on a phone.
  tall?: boolean;
  'data-testid'?: string;
  children: ReactNode;
}

export function ResponsiveDialog({
  open,
  onClose,
  title,
  description,
  footer,
  size = 'md',
  tall = false,
  'data-testid': testId,
  children,
}: ResponsiveDialogProps) {
  const isMobile = useIsMobile();
  const onOpenChange = (next: boolean) => {
    if (!next) onClose();
  };

  if (isMobile) {
    return (
      <Drawer open={open} autoFocus onOpenChange={onOpenChange}>
        <DrawerContent
          data-testid={testId}
          className={cn(tall && 'h-[95svh] data-[vaul-drawer-direction=bottom]:max-h-[95svh]')}
        >
          <DrawerHeader className="text-left">
            <DrawerTitle>{title}</DrawerTitle>
            {description && <DrawerDescription>{description}</DrawerDescription>}
          </DrawerHeader>
          <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-4 pb-4">
            {children}
          </div>
          {footer && (
            <DrawerFooter className="border-t pb-[max(1rem,env(safe-area-inset-bottom))]">
              {footer}
            </DrawerFooter>
          )}
        </DrawerContent>
      </Drawer>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-testid={testId}
        className={cn(
          'max-h-[90svh]',
          footer ? 'grid-rows-[auto_minmax(0,1fr)_auto]' : 'grid-rows-[auto_minmax(0,1fr)]',
          WIDTHS[size],
        )}
      >
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <div className="-mx-4 -my-1 flex flex-col gap-4 overflow-y-auto px-4 py-1">{children}</div>
        {footer && <DialogFooter>{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
}
