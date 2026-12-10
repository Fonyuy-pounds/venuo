import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { bricolageGrotesque, plusJakartaSans } from '@/lib/fonts';
import '@/styles/globals.css';

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  // In Next.js 15, notFound() cannot be used in the root layout.
  // The next-intl middleware already handles redirecting invalid locales,
  // so we can safely assume the locale is valid here.
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${bricolageGrotesque.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}