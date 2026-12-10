'use client';

import * as React from 'react';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog';

/**
 * Bottom sheet / side drawer — named convenience aliases over Dialog's existing
 * variant="sheet" so focus trap, Escape, and focus-return are inherited for free
 * from the same Radix primitive, rather than a second implementation.
 */
export const Sheet = Dialog;
export const SheetTrigger = DialogTrigger;
export const SheetClose = DialogClose;
export const SheetHeader = DialogHeader;
export const SheetTitle = DialogTitle;
export const SheetDescription = DialogDescription;

export const SheetContent = React.forwardRef<
  React.ElementRef<typeof DialogContent>,
  Omit<React.ComponentPropsWithoutRef<typeof DialogContent>, 'variant'>
>(({ side = 'bottom', ...props }, ref) => <DialogContent ref={ref} variant="sheet" side={side} {...props} />);
SheetContent.displayName = 'SheetContent';
