import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import type { AppLocale } from '@/i18n/routing';
import { buildPublicMetadata } from '@/lib/metadata';
import { routes } from '@/lib/routes';
import { apiClient } from '@/services/api-client';
import { Button, Card, CardContent } from '@venuo/ui';
import { HomeHero } from '@/components/venuo/home-hero';
import { ToghuDivider } from '@/components/venuo/toghu';
import { ErrorState } from '@/components/venuo/states';
import { Body, Heading } from '@/components/venuo/typography';
import { HomeDiscovery } from '@/features/home/home-discovery';
import { TourSection } from '@/features/home/tour-section';

const BROWSE_CITIES = [
  { slug: 'bamenda', name: 'Bamenda' },
  { slug: 'douala', name: 'Douala' },
  { slug: 'yaounde', name: 'Yaoundé' },
  { slug: 'buea', name: 'Buea' },
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });

  return buildPublicMetadata({
    locale,
    path: '/',
    title: `VENUO — ${t('heroTitle')}`,
    description: t('heroSubtitle'),
    imageUrl: `/${locale}/opengraph-image`,
  });
}

export default async function HomePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: AppLocale }>;
  searchParams: Promise<{ theme?: string }>;
}) {
  const { locale } = await params;
  const { theme } = await searchParams;
  const themeOverride = theme === 'light' || theme === 'dark' ? theme : undefined;
  const t = await getTranslations({ locale, namespace: 'home' });

  let discovery;
  try {
    discovery = await apiClient.getHomeDiscovery();
  } catch {
    return (
      <div className="flex flex-col px-6 pb-16 pt-6">
        <ErrorState title={t('errorTitle')} description={t('errorDescription')} />
      </div>
    );
  }

  const { featuredShows, featuredTours } = discovery;

  return (
    <div
      data-theme={themeOverride}
      className="mx-auto flex w-full max-w-6xl flex-col gap-6 bg-background px-4 pb-16 pt-4 text-foreground sm:px-6"
    >
      {/* 1. Cinematic hero banner */}
      <HomeHero
        heroBadge={t('heroBadge')}
        heroTitle={t('heroTitle')}
        heroSubtitle={t('heroSubtitle')}
        heroCtaLabel={t('heroCta')}
        heroImageUrl="/placeholders/bamenda-concert-hero.png"
        heroImageAlt={t('heroTitle')}
        placeholderNotice={t('heroPlaceholderNotice')}
      />

      <ToghuDivider />

      {/* 2 & 3. Search + This weekend in selected city (Trending omitted per C9) */}
      <HomeDiscovery featuredShows={featuredShows} />

      {/* 4. Featured tours section */}
      {featuredTours.length > 0 && <ToghuDivider />}
      <TourSection
        tours={featuredTours}
        locale={locale}
        heading={t('featuredTours')}
        viewTourLabel={t('viewTour')}
        showsLabel={(n) =>
          `${n} ${n === 1 ? t('tourShowsLabel_one') : t('tourShowsLabel_other')}`
        }
      />

      {/* 5. Browse by city section */}
      <section aria-label={t('browseByCity')} className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <Heading as="h2">{t('browseByCity')}</Heading>
          <Link
            href={`/${locale}${routes.cities()}`}
            className="text-sm font-medium text-accent hover:underline"
          >
            {t('allCities')}
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {BROWSE_CITIES.map((city) => (
            <Link
              key={city.slug}
              href={`/${locale}${routes.events()}?city=${city.slug}`}
              className="flex min-h-[var(--touch-target-min)] items-center gap-2 rounded-[var(--radius-card)] border border-border bg-surface px-4 py-3 font-display text-sm font-semibold text-foreground hover:bg-surface-elevated"
            >
              <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{city.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Become an organizer CTA (C3 -> /for-organizers) */}
      <Card>
        <CardContent className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-1">
            <Heading as="h2">{t('becomeOrganizerTitle')}</Heading>
            <Body muted>{t('becomeOrganizerSubtitle')}</Body>
          </div>
          <Button asChild>
            <Link href={`/${locale}${routes.forOrganizers()}`}>
              {t('becomeOrganizerCta')}
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
