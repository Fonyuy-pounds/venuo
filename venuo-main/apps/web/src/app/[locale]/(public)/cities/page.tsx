import type { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Badge, Button, Card, CardContent } from '@venuo/ui';
import { Body, Caption, Heading } from '@/components/venuo/typography';
import { buildPublicMetadata } from '@/lib/metadata';
import { formatDoualaDate, formatXAF } from '@/lib/format';
import { routes } from '@/lib/routes';
import { apiClient } from '@/services/api-client';
import type { AppLocale } from '@/i18n/routing';

const CITIES = [
  { slug: 'bamenda', name: 'Bamenda' },
  { slug: 'douala', name: 'Douala' },
  { slug: 'yaounde', name: 'Yaoundé' },
  { slug: 'buea', name: 'Buea' },
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  const t = await getTranslations({ locale, namespace: 'phaseB' });

  return buildPublicMetadata({
    locale: appLocale,
    path: routes.cities(),
    title: `${t('citiesTitle')} | VENUO`,
    description: t('citiesSubtitle'),
    imageUrl: `/${appLocale}/opengraph-image`,
  });
}

export default async function CitiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  const t = await getTranslations({ locale, namespace: 'phaseB' });
  const tEvents = await getTranslations({ locale, namespace: 'events' });
  const events = await apiClient.getEvents();

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-6 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-2">
        <Heading as="h1">{t('citiesTitle')}</Heading>
        <Body muted>{t('citiesSubtitle')}</Body>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {CITIES.map((city) => {
          const cityShows = events.filter((ev) => ev.citySlug === city.slug);
          return (
            <Card key={city.slug}>
              <CardContent className="flex flex-col gap-4 pt-5">
                <div className="flex items-center justify-between">
                  <Heading as="h2">{city.name}</Heading>
                  <Badge variant="accent">{cityShows.length}</Badge>
                </div>

                {cityShows.length === 0 ? (
                  <Caption>{tEvents('noUpcomingEvents')}</Caption>
                ) : (
                  <ul className="flex flex-col gap-2">
                    {cityShows.map((show) => (
                      <li
                        key={show.id}
                        className="flex items-center justify-between gap-2 rounded-[var(--radius-control)] border border-border p-3"
                      >
                        <div className="min-w-0">
                          <Link
                            href={`/${locale}${routes.cityShow(show.citySlug, show.showSlug)}`}
                            className="block truncate font-semibold text-foreground hover:underline"
                          >
                            {show.title}
                          </Link>
                          <Caption>
                            {show.venueName} ·{' '}
                            {formatDoualaDate(
                              show.startsAtUtc,
                              appLocale,
                              {
                                day: 'numeric',
                                month: 'short',
                              },
                              show.timeZone,
                            )}
                          </Caption>
                        </div>
                        <span className="shrink-0 text-xs font-semibold text-accent tabular-nums">
                          {formatXAF(show.startingPriceXaf, appLocale)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                <Button asChild variant="secondary" size="sm" className="w-fit">
                  <Link href={`/${locale}${routes.events()}?city=${city.slug}`}>
                    {t('eventsTitle')}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
