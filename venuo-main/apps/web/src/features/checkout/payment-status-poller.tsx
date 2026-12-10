'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Button, Card, CardContent, HoldTimer } from '@venuo/ui';
import { PaymentStatusScreen } from '@/components/venuo/payment-status-screen';
import { usePaymentStatus } from '@/hooks/use-payment-status';
import { routes } from '@/lib/routes';
import type { AppLocale } from '@/i18n/routing';
import type { PaymentStatus } from '@/types/api';

const STATUS_DESCRIPTION_KEY: Record<PaymentStatus, string> = {
  INITIATED: 'paymentInitiated',
  PENDING: 'paymentPending',
  SUCCESSFUL: 'paymentSuccessful',
  FAILED: 'paymentFailed',
  EXPIRED: 'paymentExpired',
  CANCELLED: 'paymentCancelled',
  PARTIALLY_REFUNDED: 'paymentPartiallyRefunded',
  REFUNDED: 'paymentRefunded',
};

export function PaymentStatusPoller({ orderRef, locale }: { orderRef: string; locale: AppLocale }) {
  const t = useTranslations('checkout');
  const router = useRouter();
  const { data, error, timedOut } = usePaymentStatus({ orderRef });

  const isUnknown = Boolean(error) && !data;
  const status: PaymentStatus = data?.status ?? 'INITIATED';
  const ticketId = data?.ticketIds?.[0];

  const statusLabel = isUnknown
    ? t('statusLabels.UNKNOWN')
    : timedOut
      ? t('statusLabels.EXPIRED')
      : t(`statusLabels.${status}`);

  const description = isUnknown
    ? t('paymentUnknown')
    : timedOut
      ? t('paymentExpired')
      : t(STATUS_DESCRIPTION_KEY[status]);

  const supportHref = `/${locale}${routes.support()}?orderRef=${encodeURIComponent(orderRef)}`;

  let primaryActionLabel: string | undefined;
  let onPrimaryAction: (() => void) | undefined;

  if (!isUnknown && status === 'SUCCESSFUL' && ticketId) {
    primaryActionLabel = t('viewTickets');
    onPrimaryAction = () => {
      router.push(`/${locale}${routes.ticket(ticketId)}`);
    };
  } else if (!isUnknown && status === 'FAILED') {
    primaryActionLabel = t('retryPayment');
    onPrimaryAction = () => window.history.back();
  } else if (!isUnknown && (status === 'EXPIRED' || status === 'CANCELLED' || timedOut)) {
    primaryActionLabel = t('startNewOrder');
    onPrimaryAction = () => router.push(`/${locale}${routes.home()}`);
  }

  const showHoldTimer =
    !isUnknown &&
    !timedOut &&
    (status === 'INITIATED' || status === 'PENDING') &&
    Boolean(data?.expiresAtUtc);

  return (
    <div className="flex flex-col gap-4">
      {showHoldTimer && data?.expiresAtUtc && (
        <Card>
          <CardContent className="pt-4">
            <HoldTimer
              expiresAtUtc={data.expiresAtUtc}
              totalSeconds={data.holdDurationSeconds ?? 600}
              label={t('ticketsHeldLabel')}
              expiredLabel={t('holdExpiredLabel')}
            />
          </CardContent>
        </Card>
      )}
      <PaymentStatusScreen
        status={isUnknown ? 'FAILED' : timedOut ? 'EXPIRED' : status}
        statusLabel={statusLabel}
        orderRef={orderRef}
        title={t('title')}
        description={description}
        primaryActionLabel={primaryActionLabel}
        onPrimaryAction={onPrimaryAction}
        secondaryActionLabel={t('contactSupport')}
        secondaryActionHref={supportHref}
      />
      {status === 'PENDING' && !timedOut && !isUnknown && (
        <Button variant="ghost" onClick={() => window.location.reload()} className="self-center">
          {t('retryPayment')}
        </Button>
      )}
    </div>
  );
}
