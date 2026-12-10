import type { ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, Inbox, RefreshCw, Search } from 'lucide-react';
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
 * NoResultsState — for search or filter results with no matches.
 * §15: "Acknowledge the search or filter, and offer 'Clear filters' and suggestions."
 */
export function NoResultsState({
  title,
  description,
  onClearFilters,
  clearLabel = 'Clear filters',
  className,
}: {
  title: string;
  description?: string;
  onClearFilters?: () => void;
  clearLabel?: string;
  className?: string;
}) {
  return (
    <Card className={cn('text-center', className)}>
      <CardContent className="flex flex-col items-center gap-3 py-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <Search className="h-6 w-6" aria-hidden="true" />
        </div>
        <Heading as="h3">{title}</Heading>
        {description && (
          <Body muted className="max-w-md">
            {description}
          </Body>
        )}
        {onClearFilters && (
          <Button variant="outline" size="sm" onClick={onClearFilters} className="mt-2">
            {clearLabel}
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

/**
 * ErrorState always includes an icon and text and never uses the primary button style.
 * §4.1.4 item 2: "Destructive actions use an outlined or text button in error red with an icon."
 */
export function ErrorState({
  title,
  description,
  retryLabel,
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
        {onRetry && retryLabel && (
          <Button variant="outline" size="sm" onClick={onRetry}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>{retryLabel}</span>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

/**
 * SuccessState — for calm, specific success messages.
 * §15: "Specific and calm. Heavy celebration only for genuine milestones."
 */
export function SuccessState({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn('border-success/40', className)}>
      <CardContent className="flex flex-col items-center gap-3 py-8 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10 text-success">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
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
 * LoadingState — generic skeleton for lists.
 * §15: "Skeletons that match the real layout."
 * This is a starting point; page-specific skeletons (EventCardSkeleton, TicketRowSkeleton, etc.)
 * should be created as needed.
 */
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