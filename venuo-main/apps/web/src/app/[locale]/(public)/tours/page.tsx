import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Badge, Button, Card, CardContent } from '@venuo/ui';
import { Body, Caption, Heading } from '@/components/venuo/typography';
import { buildPublicMetadata } from '@/lib/metadata';
import { routes } from '@/lib/routes';
import { apiClient } from '@/services/api-client';
import type { AppLocale } from '@/i18n/routing';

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
    path: routes.tours(),
    title: `${t('toursTitle')} | VENUO`,
    description: t('toursSubtitle'),
    imageUrl: `/${appLocale}/opengraph-image`,
  });
}

export default async function ToursIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'phaseB' });
  const tHome = await getTranslations({ locale, namespace: 'home' });
  const tours = await apiClient.getTours();

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-6 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-2">
        <Heading as="h1">{t('toursTitle')}</Heading>
        <Body muted>{t('toursSubtitle')}</Body>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {tours.map((tour) => (
          <Card key={tour.id} className="overflow-hidden">
            <div className="relative aspect-video w-full bg-surface">
              <Image
                src={tour.imageUrl}
                alt={tour.title}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <CardContent className="flex flex-col gap-3 pt-5">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="accent">{tour.artistName}</Badge>
                <Caption>{tour.dateRangeLabel}</Caption>
              </div>
              <Heading as="h2">{tour.title}</Heading>
              <Body muted>{tour.description}</Body>
              <Button asChild className="mt-1 w-fit">
                <Link href={`/${locale}${routes.tour(tour.slug)}`}>{tHome('viewTour')}</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
