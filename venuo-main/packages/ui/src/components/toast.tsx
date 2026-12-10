import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { cn } from '../lib/utils';

export type ToastTone = 'info' | 'success' | 'warning' | 'destructive';

export interface ToastBannerProps {
  title: string;
  description?: string;
  tone?: ToastTone;
  onDismiss?: () => void;
  className?: string;
}

const TONE_MAP: Record<ToastTone, { style: string; Icon: typeof Info }> = {
  info: { style: 'border-border bg-surface text-foreground', Icon: Info },
  success: { style: 'border-status-valid bg-status-valid-bg text-status-valid', Icon: CheckCircle2 },
  warning: {
    style: 'border-status-pending bg-status-pending-bg text-status-pending',
    Icon: AlertCircle,
  },
  destructive: {
    style: 'border-status-invalid bg-status-invalid-bg text-status-invalid',
    Icon: AlertCircle,
  },
};

export function ToastBanner({
  title,
  description,
  tone = 'info',
  onDismiss,
  className,
}: ToastBannerProps) {
  const { style, Icon } = TONE_MAP[tone];

  return (
    <div
      role={tone === 'destructive' ? 'alert' : 'status'}
      className={cn(
        'flex items-start gap-3 rounded-[var(--radius-card)] border p-4 shadow-md',
        style,
        className,
      )}
    >
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <div className="flex-1">
        <p className="font-display text-sm font-semibold">{title}</p>
        {description && <p className="mt-0.5 text-sm opacity-90">{description}</p>}
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss"
          className="inline-flex h-[var(--touch-target-min)] w-[var(--touch-target-min)] -mr-2 -mt-2 items-center justify-center rounded-[var(--radius-control)] hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
