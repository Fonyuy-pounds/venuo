import type { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { Button, Card, CardContent } from '@venuo/ui';
import { Body, Display, Heading } from '@/components/venuo/typography';
import { buildPublicMetadata } from '@/lib/metadata';
import { routes } from '@/lib/routes';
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
    path: routes.forOrganizers(),
    title: `${t('forOrganizersTitle')} | VENUO`,
    description: t('forOrganizersSubtitle'),
    imageUrl: `/${appLocale}/opengraph-image`,
  });
}

export default async function ForOrganizersPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'phaseB' });

  const steps = [
    {
      title: '1. Register & Verify',
      body: 'Create your organizer profile and submit verification details before publishing.',
    },
    {
      title: '2. Publish Events & Ticket Tiers',
      body: 'Set pricing in XAF, capacities, and clear venue & refund rules in English and French.',
    },
    {
      title: '3. Manage Entry at the Gate',
      body: 'Assign gate staff and validate QR tickets or short codes quickly—even on weak connections.',
    },
  ];

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-col gap-3">
        <Display>{t('forOrganizersTitle')}</Display>
        <Body muted className="max-w-2xl">
          {t('forOrganizersSubtitle')}
        </Body>
        <div className="mt-2 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href={`/${locale}${routes.organizerOnboarding()}`}>
              {t('registerOrganizerAction')}
            </Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href={`/${locale}${routes.organizerDashboard()}`}>
              {t('openDashboardAction')}
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {steps.map((step) => (
          <Card key={step.title}>
            <CardContent className="flex flex-col gap-2 pt-5">
              <Heading as="h2">{step.title}</Heading>
              <Body muted className="text-sm">
                {step.body}
              </Body>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
