import type { HTMLAttributes, LabelHTMLAttributes, ReactNode } from 'react';
import { cn } from '@venuo/ui';

type TypographyProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Display heading — Bricolage Grotesque (font-display).
 * Reserved for hero headlines and artist/tour names only (§4.1.10).
 */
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

/**
 * Section headings — Plus Jakarta Sans (font-sans).
 * §4.1.10: Bricolage is for hero headlines and artist/tour names ONLY.
 * Section headings (h2, h3, h4) use the interface font.
 */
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
    <Tag className={cn('font-sans', sizeMap[Tag], className)} {...props}>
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

/**
 * Small text — for legal disclaimers, footnotes, fee explanations.
 */
export function Small({
  children,
  className,
  ...props
}: TypographyProps & HTMLAttributes<HTMLSpanElement>) {
  return (
    <span className={cn('font-sans text-xs text-muted-foreground', className)} {...props}>
      {children}
    </span>
  );
}

/**
 * Label — for form fields.
 */
export function Label({
  children,
  className,
  ...props
}: TypographyProps & LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn('font-sans text-sm font-medium text-foreground', className)}
      {...props}
    >
      {children}
    </label>
  );
}

/**
 * Price — with size variants for different contexts.
 * Always uses tabular numerals for alignment.
 */
export function Price({
  children,
  className,
  size = 'md',
  ...props
}: TypographyProps &
  HTMLAttributes<HTMLSpanElement> & {
    size?: 'sm' | 'md' | 'lg' | 'xl';
  }) {
  const sizeMap = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-xl',
    xl: 'text-2xl',
  };

  return (
    <span
      className={cn(
        'font-sans font-semibold tabular-nums tracking-tight',
        sizeMap[size],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}