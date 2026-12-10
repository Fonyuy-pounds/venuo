import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Alert, Button, Card, CardContent } from '@venuo/ui';
import { StatusBadge } from '@/components/venuo/status-badge';
import { Body, Caption, Heading, Price } from '@/components/venuo/typography';
import { formatDoualaDate, formatXAF } from '@/lib/format';
import { routes } from '@/lib/routes';
import { MOCK_TICKETS } from '@/services/mocks/fixtures';
import type { AppLocale } from '@/i18n/routing';

export default async function AccountOrdersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  const t = await getTranslations({ locale, namespace: 'accountPortal' });
  const tAuth = await getTranslations({ locale, namespace: 'auth' });
  const tCheckout = await getTranslations({ locale, namespace: 'checkout' });

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div>
        <Heading as="h1">{t('ordersTitle')}</Heading>
        <Body muted className="text-sm">
          {t('ordersSubtitle')}
        </Body>
      </div>

      <Alert variant="info" description={tAuth('mockAuthNotice')} />

      <div className="flex flex-col gap-4">
        {MOCK_TICKETS.map((ticket) => (
          <Card key={ticket.orderRef}>
            <CardContent className="flex flex-col gap-4 pt-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <Caption>
                    {t('orderRefLabel')}:{' '}
                    <span className="font-mono font-semibold tabular-nums">{ticket.orderRef}</span>
                  </Caption>
                  <Heading as="h2" className="mt-1">
                    {ticket.showTitle}
                  </Heading>
                  <Caption>
                    {ticket.cityName} · {ticket.venueName} ·{' '}
                    {formatDoualaDate(ticket.startsAtUtc, appLocale, undefined, ticket.timeZone)}
                  </Caption>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <StatusBadge status="SUCCESSFUL" label={tCheckout('statusLabels.SUCCESSFUL')} />
                  <Price>{formatXAF(ticket.pricePaidXaf, appLocale)}</Price>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                <Button asChild size="sm">
                  <Link href={`/${locale}${routes.ticket(ticket.id)}`}>
                    {t('viewTicketAction')}
                  </Link>
                </Button>
                <Button asChild variant="ghost" size="sm">
                  <Link
                    href={`/${locale}${routes.support()}?orderRef=${encodeURIComponent(ticket.orderRef)}`}
                  >
                    {t('reportProblemAction')}
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
