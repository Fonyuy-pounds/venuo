import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export type AlertVariant = 'info' | 'success' | 'warning' | 'destructive';

export interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  description: string;
  onDismiss?: () => void;
  dismissLabel?: string;
  className?: string;
}

const VARIANT_MAP: Record<AlertVariant, { style: string; Icon: typeof Info }> = {
  info: { style: 'border-status-pending bg-status-pending-bg text-status-pending', Icon: Info },
  success: { style: 'border-status-valid bg-status-valid-bg text-status-valid', Icon: CheckCircle2 },
  warning: {
    style: 'border-status-already-scanned bg-status-already-scanned-bg text-status-already-scanned',
    Icon: AlertTriangle,
  },
  destructive: {
    style: 'border-status-invalid bg-status-invalid-bg text-status-invalid',
    Icon: XCircle,
  },
};

/**
 * Context-specific feedback that stays on the page (contrast the Toast, which is
 * transient). The component only renders whatever `title`/`description` strings
 * it's given — callers must pass translated text (next-intl `t(...)`), never
 * hard-coded copy, per §14.
 */
export function Alert({
  variant = 'info',
  title,
  description,
  onDismiss,
  dismissLabel = 'Dismiss',
  className,
}: AlertProps) {
  const { style, Icon } = VARIANT_MAP[variant];

  return (
    <div
      role={variant === 'destructive' ? 'alert' : 'status'}
      className={cn('flex items-start gap-3 rounded-[var(--radius-card)] border p-4', style, className)}
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <div className="flex-1">
        {title && <p className="font-sans text-sm font-semibold">{title}</p>}
        <p className={cn('text-sm', title && 'mt-0.5 opacity-90')}>{description}</p>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={dismissLabel}
          className="-mr-2 -mt-2 inline-flex h-[var(--touch-target-min)] w-[var(--touch-target-min)] items-center justify-center rounded-[var(--radius-control)] hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
