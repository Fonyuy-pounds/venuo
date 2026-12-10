import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { AlertTriangle, FileWarning } from 'lucide-react';
import { Badge, Button, Card, CardContent } from '@venuo/ui';
import { OrganizerStatCard } from '@/components/venuo/cards';
import { Caption, Heading } from '@/components/venuo/typography';
import { formatDoualaDate, formatXAF } from '@/lib/format';
import { routes } from '@/lib/routes';
import type { AppLocale } from '@/i18n/routing';

interface AttentionItem {
  kind: 'lowInventory' | 'draft';
  show: string;
  category?: string;
  count?: number;
}

const MOCK_ATTENTION_ITEMS: AttentionItem[] = [
  { kind: 'lowInventory', show: 'Kora Pulse — Sample Night 1', category: 'VIP Lounge', count: 3 },
  { kind: 'draft', show: 'Afro-Soul Sample Night — Douala' },
];

const MOCK_UPCOMING_SHOWS = [
  {
    id: 'show-bamenda-001',
    title: 'Kora Pulse — Sample Night 1',
    venueName: 'Horizon Sample Hall',
    startsAtUtc: '2026-12-12T19:00:00.000Z',
    sold: 204,
    capacity: 300,
  },
  {
    id: null,
    title: 'Afro-Soul Sample Night — Douala',
    venueName: 'Studio Sample Douala',
    startsAtUtc: '2026-12-19T20:00:00.000Z',
    sold: 0,
    capacity: 450,
  },
];

export default async function OrganizerDashboardPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  const t = await getTranslations({ locale, namespace: 'organizer' });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <Heading as="h1">{t('dashboardTitle')}</Heading>
        <Button asChild>
          <Link href={`/${locale}${routes.organizerCreateEvent()}`}>{t('createEventAction')}</Link>
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <OrganizerStatCard label={t('ticketsSoldToday')} value="48" helper={t('updatedJustNow')} icon="users" />
        <OrganizerStatCard label={t('revenue')} value={formatXAF(1_240_000, appLocale)} />
        <OrganizerStatCard label={t('upcomingShows')} value={String(MOCK_UPCOMING_SHOWS.length)} />
        <OrganizerStatCard label={t('checkInRate')} value="86%" />
      </div>

      <div>
        <Heading as="h3" className="mb-3">
          {t('needsAttention')}
        </Heading>
        {MOCK_ATTENTION_ITEMS.length === 0 ? (
          <Caption>{t('noAttentionItems')}</Caption>
        ) : (
          <div className="flex flex-col gap-2">
            {MOCK_ATTENTION_ITEMS.map((item, index) => (
              <Card key={index}>
                <CardContent className="flex items-start gap-3 py-3">
                  {item.kind === 'lowInventory' ? (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
                  ) : (
                    <FileWarning className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  )}
                  <p className="text-sm text-foreground">
                    {item.kind === 'lowInventory'
                      ? t('lowInventoryWarning', {
                          category: item.category ?? '',
                          show: item.show,
                          count: item.count ?? 0,
                        })
                      : t('draftEventWarning', { show: item.show })}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <div>
        <Heading as="h3" className="mb-3">
          {t('yourShows')}
        </Heading>
        <div className="flex flex-col gap-2">
          {MOCK_UPCOMING_SHOWS.map((show) => (
            <Card key={show.title}>
              <CardContent className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-sans text-sm font-semibold text-foreground">{show.title}</p>
                  <Caption>
                    {show.venueName} · {formatDoualaDate(show.startsAtUtc, appLocale)}
                  </Caption>
                </div>
                <div className="flex items-center gap-3">
                  <p className="font-sans text-sm tabular-nums text-muted-foreground">
                    {show.sold}/{show.capacity}
                  </p>
                  {show.id && (
                    <Link
                      href={`/${locale}${routes.organizerInventory(show.id)}`}
                      className="text-sm font-medium text-primary underline-offset-4 hover:underline"
                    >
                      {t('inventoryTitle')}
                    </Link>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <Heading as="h3" className="mb-3">
          {t('pendingFlowsTitle')}
        </Heading>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            t('pendingTours'),
            t('pendingCategories'),
            t('pendingCancellation'),
            t('pendingPayouts'),
          ].map((label) => (
            <Card key={label}>
              <CardContent className="flex items-center justify-between gap-3 py-3">
                <span className="text-sm text-muted-foreground">{label}</span>
                <Badge variant="outline">Pending</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
