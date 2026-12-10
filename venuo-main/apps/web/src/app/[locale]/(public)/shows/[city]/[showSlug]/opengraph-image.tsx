import { ImageResponse } from 'next/og';
import { formatDoualaDate } from '@/lib/format';
import { apiClient } from '@/services/api-client';
import type { AppLocale } from '@/i18n/routing';

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string; city: string; showSlug: string }>;
}) {
  const { locale, city, showSlug } = await params;
  const appLocale = locale as AppLocale;

  let title = 'VENUO Live';
  let subtitle = 'Bamenda, Cameroon';

  try {
    const show = await apiClient.getCityShow(city, showSlug);
    title = show.title;
    subtitle = `${show.cityName} · ${show.venueName} · ${formatDoualaDate(show.startsAtUtc, appLocale, undefined, show.timeZone)}`;
  } catch {
    // Fallback to brand default
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#17203F',
          color: '#F7F1E5',
          padding: '64px',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, fontWeight: 700, color: '#E8A93A' }}>
          VENUO
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.1 }}>{title}</div>
          <div style={{ fontSize: 28, color: '#DDD3BE' }}>{subtitle}</div>
        </div>
        <div style={{ display: 'flex', fontSize: 22, color: '#E8A93A' }}>
          Official Tickets · XAF
        </div>
      </div>
    ),
    { ...size },
  );
}
