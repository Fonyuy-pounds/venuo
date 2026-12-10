import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { PublicLayoutShell } from '@/app/public-layout-shell';
import { MobileBottomBar } from '@/components/venuo/mobile-bottom-bar';
import { OfflineBanner } from '@/components/venuo/offline-banner';
import { PrototypeBanner } from '@/components/venuo/prototype-banner';
import { PublicFooter } from '@/components/venuo/public-footer';
import { SiteHeader } from '@/components/venuo/site-header';
import { SkipLink } from '@/components/venuo/skip-link';
import { routes } from '@/lib/routes';
import type { AppLocale } from '@/i18n/routing';

export default async function PublicLayout({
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
    <PublicLayoutShell defaultTheme="dark">
      <SkipLink label={tCommon('skipToContent')} />
      <PrototypeBanner message={tCommon('prototypeBanner')} />
      <OfflineBanner />
      <SiteHeader
        locale={appLocale}
        showSearch
        links={[
          { href: `/${locale}${routes.events()}`, label: t('events') },
          { href: `/${locale}${routes.tours()}`, label: t('tours') },
          {
            href: `/${locale}${routes.accountTickets()}`,
            label: t('myTickets'),
            hideOnMobileMenu: true,
          },
        ]}
      />
      <main id="main-content" className="flex-1 pb-20 sm:pb-0">
        {children}
      </main>
      <PublicFooter locale={appLocale} />
      <MobileBottomBar locale={appLocale} />
    </PublicLayoutShell>
  );
}
