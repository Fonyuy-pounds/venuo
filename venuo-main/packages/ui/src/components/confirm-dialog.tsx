'use client';

import * as React from 'react';
import { AlertTriangle } from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './dialog';

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  /** Names the exact outcome (e.g. "Cancel order"), never a generic "Confirm" (§15). */
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  /** Destructive confirmations use an outlined error-red button with an icon,
   * never a filled button — a filled Laterite/red button reads as a primary CTA (§4.1.4 item 2). */
  destructive?: boolean;
  loading?: boolean;
}

/**
 * Built on the existing Dialog primitives, so focus trap, Escape-to-close and
 * focus-return to the trigger all come from Radix for free. --z-modal (60) is
 * already above --z-sticky (40), so this can never render behind a sticky header.
 */
export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel,
  onConfirm,
  destructive = false,
  loading = false,
}: ConfirmDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85dvh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button type="button" variant="secondary" onClick={() => onOpenChange(false)} disabled={loading}>
            {cancelLabel}
          </Button>
          <Button
            type="button"
            variant={destructive ? 'outline' : 'primary'}
            loading={loading}
            onClick={onConfirm}
            className={cn(
              destructive && 'border-destructive text-destructive hover:bg-status-invalid-bg',
            )}
          >
            {destructive && <AlertTriangle className="h-4 w-4" aria-hidden="true" />}
            {confirmLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
