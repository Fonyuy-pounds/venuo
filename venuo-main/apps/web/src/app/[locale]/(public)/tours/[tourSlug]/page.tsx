import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { Badge, Button, Card, CardContent } from '@venuo/ui';
import { ToghuDivider } from '@/components/venuo/toghu';
import { Body, Caption, Display, Heading } from '@/components/venuo/typography';
import { buildPublicMetadata } from '@/lib/metadata';
import { formatDoualaDate, formatXAF } from '@/lib/format';
import { routes } from '@/lib/routes';
import { apiClient } from '@/services/api-client';
import type { AppLocale } from '@/i18n/routing';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; tourSlug: string }>;
}): Promise<Metadata> {
  const { locale, tourSlug } = await params;
  const appLocale = locale as AppLocale;

  try {
    const tour = await apiClient.getTourBySlug(tourSlug);
    return buildPublicMetadata({
      locale: appLocale,
      path: routes.tour(tourSlug),
      title: `${tour.title} | VENUO`,
      description: tour.description,
      imageUrl: `/${appLocale}/opengraph-image`,
    });
  } catch {
    return buildPublicMetadata({
      locale: appLocale,
      path: routes.tour(tourSlug),
      title: 'Tour | VENUO',
      description: 'Multi-city tour itinerary on VENUO.',
    });
  }
}

export default async function TourDetailPage({
  params,
}: {
  params: Promise<{ locale: string; tourSlug: string }>;
}) {
  const { locale, tourSlug } = await params;
  const appLocale = locale as AppLocale;
  const t = await getTranslations({ locale, namespace: 'phaseB' });
  const tEvents = await getTranslations({ locale, namespace: 'events' });

  let tour;
  try {
    tour = await apiClient.getTourBySlug(tourSlug);
  } catch {
    notFound();
  }

  return (
    <article className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-6 sm:px-6 sm:py-10">
      <div className="relative aspect-video w-full overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface">
        <Image
          src={tour.imageUrl}
          alt={tour.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1024px"
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-scrim-image" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 sm:p-8">
          <Badge variant="accent" className="w-fit">
            {tour.artistName}
          </Badge>
          <Display className="text-white">{tour.title}</Display>
          <Body className="text-white/90">{tour.dateRangeLabel}</Body>
        </div>
      </div>

      <Body muted>{tour.description}</Body>

      <ToghuDivider />

      <section aria-label={t('itineraryHeading')} className="flex flex-col gap-4">
        <Heading as="h2">{t('itineraryHeading')}</Heading>
        <div className="flex flex-col gap-3">
          {tour.stops.map((stop) => {
            const isSoldOut = stop.availability === 'SOLD_OUT';
            return (
              <Card key={`${stop.citySlug}-${stop.showSlug}`}>
                <CardContent className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center">
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Heading as="h3">{stop.cityName}</Heading>
                      {stop.availability === 'ON_SALE' && (
                        <Badge variant="outline">{t('onSaleBadge')}</Badge>
                      )}
                      {stop.availability === 'SELLING_FAST' && (
                        <Badge variant="accent">{t('sellingFastBadge')}</Badge>
                      )}
                      {isSoldOut && <Badge variant="destructive">{tEvents('soldOut')}</Badge>}
                    </div>
                    <Caption>
                      {stop.venueName} · {formatDoualaDate(stop.startsAtUtc, appLocale)}
                    </Caption>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span className="font-sans text-sm font-semibold text-foreground tabular-nums">
                      {tEvents('startingFrom')} {formatXAF(stop.startingPriceXaf, appLocale)}
                    </span>
                    {isSoldOut ? (
                      <Button type="button" variant="secondary" disabled>
                        {tEvents('soldOut')}
                      </Button>
                    ) : (
                      <Button asChild variant="primary">
                        <Link href={`/${locale}${routes.cityShow(stop.citySlug, stop.showSlug)}`}>
                          {t('getTicketsForCity', { city: stop.cityName })}
                        </Link>
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </article>
  );
}
