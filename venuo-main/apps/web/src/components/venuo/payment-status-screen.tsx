import Link from 'next/link';
import { Button, Card, CardContent } from '@venuo/ui';
import { StatusBadge } from './status-badge';
import { Body, Heading } from './typography';
import type { PaymentStatus } from '@/types/api';

export function PaymentStatusScreen({
  status,
  statusLabel,
  orderRef,
  title,
  description,
  primaryActionLabel,
  onPrimaryAction,
  secondaryActionLabel,
  secondaryActionHref,
}: {
  status: PaymentStatus;
  statusLabel: string;
  orderRef: string;
  title: string;
  description: string;
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  secondaryActionLabel?: string;
  secondaryActionHref?: string;
}) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
        <StatusBadge status={status} label={statusLabel} />
        {/* Interface font only — §4.1.10 bans the display face in checkout/payment flows */}
        <Heading as="h2" className="font-sans">
          {title}
        </Heading>
        <Body muted className="max-w-md">
          {description}
        </Body>
        <p className="font-mono text-xs text-muted-foreground tabular-nums">Ref: {orderRef}</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {primaryActionLabel && onPrimaryAction && (
            <Button
              variant={status === 'SUCCESSFUL' ? 'primary' : 'outline'}
              onClick={onPrimaryAction}
            >
              {primaryActionLabel}
            </Button>
          )}
          {secondaryActionLabel && secondaryActionHref && (
            <Button asChild variant="ghost">
              <Link href={secondaryActionHref}>{secondaryActionLabel}</Link>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
