import {
  AlertCircle,
  Ban,
  CheckCircle2,
  Clock,
  RefreshCcw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import { cn } from '@venuo/ui';
import type { PaymentStatus, TicketStatus } from '@/types/api';

type AnyStatus = TicketStatus | PaymentStatus;

const STATUS_STYLES: Record<AnyStatus, { classes: string; Icon: typeof CheckCircle2 }> = {
  VALID: { classes: 'bg-status-valid-bg text-status-valid', Icon: CheckCircle2 },
  SUCCESSFUL: { classes: 'bg-status-valid-bg text-status-valid', Icon: CheckCircle2 },
  INVALID: { classes: 'bg-status-invalid-bg text-status-invalid', Icon: XCircle },
  FAILED: { classes: 'bg-status-invalid-bg text-status-invalid', Icon: XCircle },
  ALREADY_SCANNED: {
    classes: 'bg-status-already-scanned-bg text-status-already-scanned',
    Icon: ShieldAlert,
  },
  INITIATED: { classes: 'bg-status-pending-bg text-status-pending', Icon: Clock },
  PENDING: { classes: 'bg-status-pending-bg text-status-pending', Icon: Clock },
  EXPIRED: { classes: 'bg-status-expired-bg text-status-expired', Icon: AlertCircle },
  CANCELLED: { classes: 'bg-status-cancelled-bg text-status-cancelled', Icon: Ban },
  PARTIALLY_REFUNDED: { classes: 'bg-status-pending-bg text-status-pending', Icon: RefreshCcw },
  REFUNDED: { classes: 'bg-status-expired-bg text-status-expired', Icon: RefreshCcw },
};

export function StatusBadge({
  status,
  label,
  className,
}: {
  status: AnyStatus;
  label: string;
  className?: string;
}) {
  const { classes, Icon } = STATUS_STYLES[status];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[var(--radius-control)] px-3 py-1 font-sans text-xs font-semibold tracking-wide',
        classes,
        className,
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
