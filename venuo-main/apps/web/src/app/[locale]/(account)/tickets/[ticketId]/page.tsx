import { getTranslations } from 'next-intl/server';
import { ErrorState } from '@/components/venuo/states';
import { GuestTicketGate } from '@/features/account/guest-ticket-gate';
import { apiClient } from '@/services/api-client';
import type { AppLocale } from '@/i18n/routing';

export default async function TicketDetailPage({
  params,
}: {
  params: Promise<{ locale: string; ticketId: string }>;
}) {
  const { locale, ticketId } = await params;
  const appLocale = locale as AppLocale;
  const tTickets = await getTranslations({ locale, namespace: 'tickets' });
  const tErrors = await getTranslations({ locale, namespace: 'errors' });

  let ticket;
  try {
    ticket = await apiClient.getTicket(ticketId);
  } catch {
    return (
      <div className="mx-auto max-w-md py-8">
        <ErrorState title={tErrors('notFound')} description={tTickets('noTickets')} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-md py-4">
      <GuestTicketGate ticket={ticket} locale={appLocale} />
    </div>
  );
}
