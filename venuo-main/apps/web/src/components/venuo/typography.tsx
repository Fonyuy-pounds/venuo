import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@venuo/ui';

type TypographyProps = {
  children: ReactNode;
  className?: string;
};

export function Display({
  children,
  className,
  ...props
}: TypographyProps & HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h1
      className={cn(
        'font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl',
        className,
      )}
      {...props}
    >
      {children}
    </h1>
  );
}

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4';

export function Heading({
  as: Tag = 'h2',
  children,
  className,
  ...props
}: TypographyProps &
  HTMLAttributes<HTMLHeadingElement> & {
    as?: HeadingLevel;
  }) {
  const sizeMap: Record<HeadingLevel, string> = {
    h1: 'text-3xl font-bold leading-tight sm:text-4xl',
    h2: 'text-2xl font-semibold leading-snug sm:text-3xl',
    h3: 'text-xl font-semibold leading-snug',
    h4: 'text-lg font-medium leading-snug',
  };

  return (
    <Tag className={cn('font-display', sizeMap[Tag], className)} {...props}>
      {children}
    </Tag>
  );
}

export function Body({
  children,
  className,
  muted = false,
  ...props
}: TypographyProps &
  HTMLAttributes<HTMLParagraphElement> & {
    muted?: boolean;
  }) {
  return (
    <p
      className={cn(
        'font-sans text-base leading-relaxed',
        muted ? 'text-muted-foreground' : 'text-foreground',
        className,
      )}
      {...props}
    >
      {children}
    </p>
  );
}

export function Caption({
  children,
  className,
  ...props
}: TypographyProps & HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={cn('font-sans text-sm text-muted-foreground', className)} {...props}>
      {children}
    </span>
  );
}

export function Price({
  children,
  className,
  ...props
}: TypographyProps & HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn('font-sans text-lg font-semibold tabular-nums tracking-tight', className)}
      {...props}
    >
      {children}
    </span>
  );
}
