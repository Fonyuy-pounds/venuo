import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-[var(--radius-control)] px-2.5 py-1 font-display text-xs font-semibold tracking-wide',
  {
    variants: {
      variant: {
        default: 'bg-muted text-foreground',
        accent: 'bg-accent text-accent-foreground',
        success: 'bg-status-valid-bg text-status-valid',
        warning: 'bg-status-pending-bg text-status-pending',
        destructive: 'bg-status-invalid-bg text-status-invalid',
        outline: 'border border-border text-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { badgeVariants };
