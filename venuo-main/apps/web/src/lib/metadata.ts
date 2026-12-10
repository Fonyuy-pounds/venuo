import type { Metadata } from 'next';
import { routing, type AppLocale } from '@/i18n/routing';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://venuo.cm';

export function buildPublicMetadata({
  locale,
  path,
  title,
  description,
  imageUrl,
}: {
  locale: AppLocale;
  path: string;
  title: string;
  description: string;
  imageUrl?: string;
}): Metadata {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const canonical = `${APP_URL}/${locale}${normalizedPath}`;

  const languages: Record<string, string> = {};
  for (const loc of routing.locales) {
    languages[loc] = `${APP_URL}/${loc}${normalizedPath}`;
  }

  return {
    title,
    description,
    metadataBase: new URL(APP_URL),
    alternates: {
      canonical,
      languages,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'VENUO',
      locale: locale === 'fr' ? 'fr_CM' : 'en_CM',
      type: 'website',
      ...(imageUrl
        ? {
            images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}
