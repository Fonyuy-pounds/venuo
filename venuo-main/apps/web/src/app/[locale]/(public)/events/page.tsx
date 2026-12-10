import { Suspense } from 'react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Skeleton } from '@venuo/ui';
import { EventsCatalog } from '@/features/events/events-catalog';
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
    path: routes.events(),
    title: `${t('eventsTitle')} | VENUO`,
    description: t('citiesSubtitle'),
    imageUrl: `/${appLocale}/opengraph-image`,
  });
}

export default async function EventsPage() {
  const events = await apiClient.getEvents();

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <Suspense fallback={<Skeleton className="h-96 w-full rounded-[var(--radius-card)]" />}>
        <EventsCatalog events={events} />
      </Suspense>
    </div>
  );
}
