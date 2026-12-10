'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '../lib/utils';

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      'fixed inset-0 z-[var(--z-modal)] bg-black/60 backdrop-blur-[2px]',
      className,
    )}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

const SHEET_SIDE_STYLES: Record<'bottom' | 'left' | 'right', string> = {
  bottom:
    'inset-x-0 bottom-0 max-h-[90dvh] overflow-y-auto rounded-t-[var(--radius-sheet)] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:left-1/2 sm:top-1/2 sm:bottom-auto sm:max-w-lg sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[var(--radius-sheet)] sm:pb-6',
  right:
    'inset-y-0 right-0 h-full max-w-sm overflow-y-auto rounded-l-[var(--radius-sheet)] pb-[max(1.5rem,env(safe-area-inset-bottom))]',
  left:
    'inset-y-0 left-0 h-full max-w-sm overflow-y-auto rounded-r-[var(--radius-sheet)] pb-[max(1.5rem,env(safe-area-inset-bottom))]',
};

export const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
    variant?: 'modal' | 'sheet';
    /** Only used when variant="sheet". Defaults to "bottom" (a bottom sheet on
     * mobile that re-centers into a modal at sm+, matching the pre-existing
     * behavior); "left"/"right" render as a fixed side drawer at every width. */
    side?: 'bottom' | 'left' | 'right';
  }
>(({ className, children, variant = 'modal', side = 'bottom', ...props }, ref) => (
  <DialogPrimitive.Portal>
    <DialogOverlay />
    <DialogPrimitive.Content
      ref={ref}
      className={cn(
        'fixed z-[var(--z-modal)] w-full border border-border bg-surface text-foreground shadow-lg focus-visible:outline-none',
        variant === 'modal'
          ? 'left-1/2 top-1/2 max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-[var(--radius-sheet)] p-6'
          : cn('p-6', SHEET_SIDE_STYLES[side]),
        className,
      )}
      {...props}
    >
      {variant === 'sheet' && side === 'bottom' && (
        <div
          aria-hidden="true"
          className="mx-auto -mt-2 mb-3 h-1.5 w-10 shrink-0 rounded-full bg-border-strong sm:hidden"
        />
      )}
      {children}
      <DialogPrimitive.Close
        aria-label="Close"
        className="absolute right-4 top-4 inline-flex h-[var(--touch-target-min)] w-[var(--touch-target-min)] items-center justify-center rounded-[var(--radius-control)] text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </DialogPrimitive.Close>
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
));
DialogContent.displayName = DialogPrimitive.Content.displayName;

export function DialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col gap-1.5 pr-10', className)} {...props} />;
}

export const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn('font-display text-xl font-semibold leading-snug', className)}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

export const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn('text-sm text-muted-foreground', className)}
    {...props}
  />
));
DialogDescription.displayName = DialogPrimitive.Description.displayName;
