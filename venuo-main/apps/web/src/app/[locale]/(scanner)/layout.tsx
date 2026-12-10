import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { getTranslations } from 'next-intl/server';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default async function ScannerLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'scanner' });

  return (
    <div
      data-theme="dark"
      className="flex min-h-screen flex-col bg-background text-foreground"
    >
      <header className="border-b border-border bg-surface px-4 py-3">
        <div className="mx-auto flex max-w-md items-center justify-between gap-2">
          <span className="font-display text-lg font-bold tracking-tight">{t('toolTitle')}</span>
          <span className="rounded-[var(--radius-control)] bg-status-pending-bg px-2.5 py-1 text-xs font-semibold text-status-pending">
            {t('toolBadge')}
          </span>
        </div>
      </header>
      <main className="mx-auto w-full max-w-md flex-1 px-4 py-4">{children}</main>
    </div>
  );
}
