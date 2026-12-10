import * as React from 'react';
import { cn } from '../lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, rows = 4, ...props }, ref) => {
    return (
      <textarea
        rows={rows}
        aria-invalid={error || undefined}
        className={cn(
          'flex w-full rounded-[var(--radius-control)] border bg-surface px-3.5 py-2.5 font-sans text-base text-foreground placeholder:text-muted-foreground transition-colors duration-[var(--duration-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50',
          error ? 'border-destructive focus-visible:outline-destructive' : 'border-border-strong',
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Textarea.displayName = 'Textarea';
