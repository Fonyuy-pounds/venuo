import { AlertTriangle, CheckCircle2, Clock, CloudOff, ShieldAlert, XCircle } from 'lucide-react';
import { Button, Card, CardContent, cn } from '@venuo/ui';
import { Body, Heading } from './typography';
import type { TicketStatus } from '@/types/api';

export type ScannerResultStatus = TicketStatus | 'WRONG_SHOW' | 'OFFLINE_SAVED';

const SCANNER_CONFIG: Record<
  ScannerResultStatus,
  {
    bgClass: string;
    textClass: string;
    Icon: typeof CheckCircle2;
  }
> = {
  VALID: {
    bgClass: 'border-status-valid bg-status-valid-bg',
    textClass: 'text-status-valid',
    Icon: CheckCircle2,
  },
  ALREADY_SCANNED: {
    bgClass: 'border-status-already-scanned bg-status-already-scanned-bg',
    textClass: 'text-status-already-scanned',
    Icon: ShieldAlert,
  },
  EXPIRED: {
    bgClass: 'border-status-expired bg-status-expired-bg',
    textClass: 'text-status-expired',
    Icon: Clock,
  },
  WRONG_SHOW: {
    bgClass: 'border-status-invalid bg-status-invalid-bg',
    textClass: 'text-status-invalid',
    Icon: AlertTriangle,
  },
  OFFLINE_SAVED: {
    bgClass: 'border-status-pending bg-status-pending-bg',
    textClass: 'text-status-pending',
    Icon: CloudOff,
  },
  INVALID: {
    bgClass: 'border-status-invalid bg-status-invalid-bg',
    textClass: 'text-status-invalid',
    Icon: XCircle,
  },
  CANCELLED: {
    bgClass: 'border-status-cancelled bg-status-cancelled-bg',
    textClass: 'text-status-cancelled',
    Icon: XCircle,
  },
};

export interface ScannerResultScreenProps {
  status: ScannerResultStatus;
  headline: string;
  holderName?: string;
  categoryName?: string;
  detailMessage?: string;
  scanNextLabel: string;
  onScanNext: () => void;
  className?: string;
}

/**
 * High-contrast manual lookup result screen designed for dark venues, sunlight, and fast gate checks.
 */
export function ScannerResultScreen({
  status,
  headline,
  holderName,
  categoryName,
  detailMessage,
  scanNextLabel,
  onScanNext,
  className,
}: ScannerResultScreenProps) {
  const { bgClass, textClass, Icon } = SCANNER_CONFIG[status];

  return (
    <Card role="status" aria-live="assertive" className={cn('border-2', bgClass, className)}>
      <CardContent className="flex flex-col items-center gap-4 py-8 text-center">
        <Icon className={cn('h-16 w-16 stroke-[2.25]', textClass)} aria-hidden="true" />
        {/* Interface font only — §4.1.10 bans the display face on the scanner */}
        <p className={cn('font-sans text-3xl font-bold leading-tight sm:text-4xl', textClass)}>
          {headline}
        </p>

        {(holderName || categoryName) && (
          <div className="flex flex-col gap-1 rounded-[var(--radius-control)] bg-surface/90 px-5 py-3 text-foreground">
            {holderName && <Heading as="h3">{holderName}</Heading>}
            {categoryName && <Body className="font-medium">{categoryName}</Body>}
          </div>
        )}

        {detailMessage && <Body className="max-w-xs font-medium text-qr-foreground">{detailMessage}</Body>}

        {/* §4.1.4/§9.2: scanner results never show a Laterite button, so a result
            can never be confused with a call to action. */}
        <Button
          type="button"
          size="lg"
          variant="secondary"
          onClick={onScanNext}
          className="mt-2 w-full"
        >
          {scanNextLabel}
        </Button>
      </CardContent>
    </Card>
  );
}
