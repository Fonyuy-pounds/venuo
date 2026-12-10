import type { ReactNode } from 'react';
import { AlertTriangle, Inbox, RefreshCw } from 'lucide-react';
import { Button, Card, CardContent, Skeleton, cn } from '@venuo/ui';
import { Body, Heading } from './typography';

export function EmptyState({
  title,
  description,
  action,
  icon,
  className,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn('text-center', className)}>
      <CardContent className="flex flex-col items-center gap-3 py-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          {icon ?? <Inbox className="h-6 w-6" aria-hidden="true" />}
        </div>
        <Heading as="h3">{title}</Heading>
        {description && (
          <Body muted className="max-w-md">
            {description}
          </Body>
        )}
        {action && <div className="pt-2">{action}</div>}
      </CardContent>
    </Card>
  );
}

/**
 * ErrorState always includes an icon and text and never uses the primary button style.
 */
export function ErrorState({
  title,
  description,
  retryLabel = 'Try again',
  onRetry,
  className,
}: {
  title: string;
  description: string;
  retryLabel?: string;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <Card role="alert" className={cn('border-destructive/40', className)}>
      <CardContent className="flex flex-col items-start gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" aria-hidden="true" />
          <div>
            <Heading as="h4">{title}</Heading>
            <Body muted className="mt-1 text-sm">
              {description}
            </Body>
          </div>
        </div>
        {onRetry && (
          <Button variant="outline" size="sm" onClick={onRetry}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>{retryLabel}</span>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

export function LoadingState({ rows = 3, className }: { rows?: number; className?: string }) {
  return (
    <div aria-busy="true" className={cn('flex flex-col gap-4', className)}>
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-border bg-surface p-5"
        >
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-10 w-32" />
        </div>
      ))}
    </div>
  );
}
