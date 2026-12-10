import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';
import { MobileBottomBar } from '@/components/venuo/mobile-bottom-bar';
import { OfflineBanner } from '@/components/venuo/offline-banner';
import { SiteHeader } from '@/components/venuo/site-header';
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
    <div data-theme="dark" className="flex min-h-screen flex-col bg-background text-foreground">
      <div className="border-b border-border bg-surface px-4 py-1.5 text-center text-xs font-medium text-muted-foreground">
        {tCommon('prototypeBanner')}
      </div>
      <OfflineBanner message={tCommon('offlineBanner')} />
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
      <main className="flex-1 pb-20 sm:pb-0">{children}</main>
      <footer className="border-t border-border bg-muted/40 py-8 pb-24 text-sm text-muted-foreground sm:pb-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <span>{t('footerLocation')}</span>
        </div>
      </footer>
      <MobileBottomBar locale={appLocale} />
    </div>
  );
}
