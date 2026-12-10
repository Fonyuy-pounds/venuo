import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { OfflineBanner } from '@/components/venuo/offline-banner';
import { SiteHeader } from '@/components/venuo/site-header';
import type { AppLocale } from '@/i18n/routing';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function OrganizerLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const appLocale = locale as AppLocale;
  const t = await getTranslations({ locale, namespace: 'nav' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  return (
    <div data-theme="light" className="flex min-h-screen flex-col bg-background text-foreground">
      <OfflineBanner message={tCommon('offlineBanner')} />
      <SiteHeader
        locale={appLocale}
        maxWidthClassName="max-w-7xl"
        badge={t('organizer')}
        links={[{ href: `/${locale}`, label: t('events') }]}
      />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">{children}</main>
    </div>
  );
}
