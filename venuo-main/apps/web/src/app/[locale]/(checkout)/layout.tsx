import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { Lock } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { OfflineBanner } from '@/components/venuo/offline-banner';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function CheckoutLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const tCommon = await getTranslations({ locale, namespace: 'common' });

  return (
    <div data-theme="light" className="flex min-h-screen flex-col bg-background text-foreground">
      <OfflineBanner message={tCommon('offlineBanner')} />
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
          <Link href={`/${locale}`} className="font-display text-lg font-bold text-foreground">
            VENUO
          </Link>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Lock className="h-3.5 w-3.5 text-success" aria-hidden="true" />
            <span>Secure Checkout</span>
          </span>
        </div>
      </header>
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6 sm:py-10">{children}</main>
    </div>
  );
}
