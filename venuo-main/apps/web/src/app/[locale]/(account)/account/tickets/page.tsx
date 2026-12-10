import type { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Badge, Button, Card, CardContent } from '@venuo/ui';
import { EmptyState } from '@/components/venuo/states';
import { Caption, Heading } from '@/components/venuo/typography';
import { formatDoualaDate } from '@/lib/format';
import { routes } from '@/lib/routes';
import { apiClient } from '@/services/api-client';
import type { AppLocale } from '@/i18n/routing';

export const metadata: Metadata = {
  title: 'My Tickets | VENUO',
};

export default async function MyTicketsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  const t = await getTranslations({ locale, namespace: 'tickets' });
  const tickets = await apiClient.getMyTickets();

  const now = Date.now();
  const sorted = [...tickets].sort(
    (a, b) => new Date(a.startsAtUtc).getTime() - new Date(b.startsAtUtc).getTime(),
  );
  const upcoming = sorted.filter((tk) => new Date(tk.startsAtUtc).getTime() >= now);
  const past = sorted.filter((tk) => new Date(tk.startsAtUtc).getTime() < now);

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Heading as="h1">{t('myTicketsTitle')}</Heading>
        <Button asChild variant="outline" size="sm">
          <Link href={`/${locale}${routes.verifyOtp()}`}>{t('retrieveAsGuest')}</Link>
        </Button>
      </div>

      {tickets.length === 0 ? (
        <EmptyState title={t('noTickets')} />
      ) : (
        <>
          {upcoming.length > 0 && (
            <section aria-label={t('upcomingTickets')} className="flex flex-col gap-3">
              <Heading as="h2">{t('upcomingTickets')}</Heading>
              {upcoming.map((tk) => (
                <Card key={tk.id}>
                  <CardContent className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <Heading as="h3">{tk.showTitle}</Heading>
                        <Badge variant="success">{tk.categoryName}</Badge>
                      </div>
                      <Caption>
                        {tk.cityName} · {tk.venueName} ·{' '}
                        {formatDoualaDate(tk.startsAtUtc, appLocale, undefined, tk.timeZone)}
                      </Caption>
                    </div>
                    <Button asChild>
                      <Link href={`/${locale}${routes.ticket(tk.id)}`}>{t('showAtGate')}</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </section>
          )}

          {past.length > 0 && (
            <section aria-label={t('pastTickets')} className="flex flex-col gap-3">
              <Heading as="h2">{t('pastTickets')}</Heading>
              {past.map((tk) => (
                <Card key={tk.id}>
                  <CardContent className="flex items-center justify-between gap-3 py-4">
                    <div>
                      <p className="font-semibold text-foreground">{tk.showTitle}</p>
                      <Caption>
                        {tk.cityName} · {formatDoualaDate(tk.startsAtUtc, appLocale, undefined, tk.timeZone)}
                      </Caption>
                    </div>
                    <Button asChild variant="secondary" size="sm">
                      <Link href={`/${locale}${routes.ticket(tk.id)}`}>{tk.shortCode}</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </section>
          )}
        </>
      )}
    </div>
  );
}
