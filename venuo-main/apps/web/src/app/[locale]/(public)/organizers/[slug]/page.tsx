import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { PublicProfileView } from '@/components/venuo/public-profile-view';
import { buildPublicMetadata } from '@/lib/metadata';
import { routes } from '@/lib/routes';
import { apiClient } from '@/services/api-client';
import type { AppLocale } from '@/i18n/routing';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const appLocale = locale as AppLocale;

  try {
    const profile = await apiClient.getProfile('organizer', slug);
    return buildPublicMetadata({
      locale: appLocale,
      path: routes.organizerProfile(slug),
      title: `${profile.name} | VENUO`,
      description: profile.bio,
      imageUrl: `/${appLocale}/opengraph-image`,
    });
  } catch {
    return buildPublicMetadata({
      locale: appLocale,
      path: routes.organizerProfile(slug),
      title: 'Organizer | VENUO',
      description: 'Organizer profile on VENUO.',
    });
  }
}

export default async function OrganizerProfilePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const appLocale = locale as AppLocale;
  const t = await getTranslations({ locale, namespace: 'phaseB' });
  const tEvents = await getTranslations({ locale, namespace: 'events' });

  let profile;
  try {
    profile = await apiClient.getProfile('organizer', slug);
  } catch {
    notFound();
  }

  return (
    <PublicProfileView
      profile={profile}
      locale={appLocale}
      labels={{
        verified: t('verifiedProfile'),
        upcomingShows: t('upcomingShowsHeading'),
        startingFrom: tEvents('startingFrom'),
        getTickets: tEvents('getTickets'),
      }}
    />
  );
}
