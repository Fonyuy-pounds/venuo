import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-control)] font-sans text-base font-semibold transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 min-h-[var(--touch-target-min)] px-5 py-2.5 cursor-pointer',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active active:scale-[0.99]',
        secondary:
          'bg-surface text-foreground border border-border hover:bg-muted active:scale-[0.99]',
        outline:
          'border border-border bg-transparent text-foreground hover:bg-muted active:scale-[0.99]',
        ghost: 'bg-transparent text-foreground hover:bg-muted',
        destructive:
          'bg-destructive text-destructive-foreground hover:opacity-90 active:scale-[0.99]',
        // §4.1.3: Laterite text only passes contrast on White (surface) — 4.30 on
        // Ivory (background) and 3.30 on Indigo both fail. Use on white cards only.
        link: 'text-primary underline-offset-4 hover:underline min-h-0 px-1 py-0.5',
      },
      size: {
        sm: 'min-h-[var(--touch-target-min)] px-3.5 text-sm',
        md: 'min-h-[var(--touch-target-min)] px-5 text-base',
        lg: 'min-h-12 px-7 text-base',
        icon: 'h-[var(--touch-target-min)] w-[var(--touch-target-min)] p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, loading = false, disabled, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';

    if (asChild) {
      return (
        <Comp
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          {...props}
        >
          {children}
        </Comp>
      );
    }

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
        {children}
      </Comp>
    );
  },
);
Button.displayName = 'Button';

export { buttonVariants };
