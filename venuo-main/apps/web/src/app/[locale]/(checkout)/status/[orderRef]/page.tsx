import { PaymentStatusPoller } from '@/features/checkout/payment-status-poller';
import type { AppLocale } from '@/i18n/routing';

export default async function PaymentStatusPage({
  params,
}: {
  params: Promise<{ locale: string; orderRef: string }>;
}) {
  const { locale, orderRef } = await params;
  return <PaymentStatusPoller orderRef={orderRef} locale={locale as AppLocale} />;
}
