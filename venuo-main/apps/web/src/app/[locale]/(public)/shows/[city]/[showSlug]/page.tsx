import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Badge } from '@venuo/ui';
import { ShareBar } from '@/components/venuo/share-bar';
import { ErrorState } from '@/components/venuo/states';
import { ToghuDivider } from '@/components/venuo/toghu';
import { Body, Caption, Display, Heading } from '@/components/venuo/typography';
import { ShowTicketPurchasePanel } from '@/features/show/show-ticket-selector';
import { formatDoualaDate } from '@/lib/format';
import { buildPublicMetadata } from '@/lib/metadata';
import { routes } from '@/lib/routes';
import { apiClient } from '@/services/api-client';
import type { AppLocale } from '@/i18n/routing';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; city: string; showSlug: string }>;
}): Promise<Metadata> {
  const { locale, city, showSlug } = await params;
  const appLocale = locale as AppLocale;

  try {
    const show = await apiClient.getCityShow(city, showSlug);
    const dateStr = formatDoualaDate(show.startsAtUtc, appLocale, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    return buildPublicMetadata({
      locale: appLocale,
      path: routes.cityShow(city, showSlug),
      title: `${show.artistName} Live - ${show.cityName} | VENUO`,
      description: `${show.title} · ${show.venueName} · ${dateStr}`,
      imageUrl: `/${appLocale}${routes.cityShow(city, showSlug)}/opengraph-image`,
    });
  } catch {
    return buildPublicMetadata({
      locale: appLocale,
      path: routes.cityShow(city, showSlug),
      title: 'VENUO — Show',
      description: 'Event discovery and ticketing in Cameroon.',
    });
  }
}

export default async function CityShowPage({
  params,
}: {
  params: Promise<{ locale: string; city: string; showSlug: string }>;
}) {
  const { locale, city, showSlug } = await params;
  const appLocale = locale as AppLocale;
  const tEvents = await getTranslations({ locale, namespace: 'events' });
  const tCheckout = await getTranslations({ locale, namespace: 'checkout' });
  const tCommon = await getTranslations({ locale, namespace: 'common' });
  const tErrors = await getTranslations({ locale, namespace: 'errors' });

  let show;
  try {
    show = await apiClient.getCityShow(city, showSlug);
  } catch {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <ErrorState title={tErrors('notFound')} description={tEvents('noUpcomingEvents')} />
      </div>
    );
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'https://venuo.cm';
  const shareUrl = `${appUrl}/${locale}${routes.cityShow(city, showSlug)}`;

  return (
    <article className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-6 sm:px-6 sm:py-10">
      {/* 16:9 Hero with controlled dark overlay */}
      <div className="relative aspect-video w-full overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface">
        <Image
          src={show.heroImageUrl}
          alt={show.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1024px"
          className="object-cover"
        />
        {/* §4.1.6: the one approved image scrim — not an arbitrary gradient */}
        <div aria-hidden="true" className="absolute inset-0 bg-scrim-image" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 sm:p-8">
          <Badge variant="accent" className="w-fit">
            {show.cityName}
          </Badge>
          <Display className="text-white">{show.title}</Display>
          <Body className="text-white/90">
            {show.venueName} · {formatDoualaDate(show.startsAtUtc, appLocale, undefined, show.timeZone)}
          </Body>
        </div>
      </div>

      <ToghuDivider />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-5">
          <div className="flex flex-col gap-2">
            <Heading as="h2">{tEvents('venue')}</Heading>
            <Body>{show.venueName}</Body>
            <Caption>
              {tEvents('doorsOpen')}: {formatDoualaDate(show.doorsOpenUtc, appLocale, undefined, show.timeZone)}
            </Caption>
            {show.organizerName && <Caption>Organizer: {show.organizerName}</Caption>}
          </div>

          {show.description && (
            <div className="flex flex-col gap-1.5 border-t border-border pt-4">
              <Heading as="h3">{tEvents('aboutEvent')}</Heading>
              <Body muted>{show.description}</Body>
            </div>
          )}

          {show.lineup && show.lineup.length > 0 && (
            <div className="flex flex-col gap-1.5 border-t border-border pt-4">
              <Heading as="h3">{tEvents('lineup')}</Heading>
              <ul className="list-disc pl-5 text-sm text-muted-foreground">
                {show.lineup.map((artist) => (
                  <li key={artist}>{artist}</li>
                ))}
              </ul>
            </div>
          )}

          {show.accessInfo && (
            <div className="flex flex-col gap-1.5 border-t border-border pt-4">
              <Heading as="h3">{tEvents('howToGetThere')}</Heading>
              <Caption>{show.accessInfo}</Caption>
            </div>
          )}

          {show.ageAndEntryInfo && (
            <div className="flex flex-col gap-1.5 border-t border-border pt-4">
              <Heading as="h3">{tEvents('ageAndEntry')}</Heading>
              <Caption>{show.ageAndEntryInfo}</Caption>
            </div>
          )}

          {show.refundPolicySummary && (
            <div className="flex flex-col gap-1.5 border-t border-border pt-4">
              <Heading as="h3">{tEvents('refundPolicy')}</Heading>
              <Caption>{show.refundPolicySummary}</Caption>
            </div>
          )}

          <div className="pt-2">
            <ShareBar
              url={shareUrl}
              title={show.title}
              copyLabel={tCommon('copyLink')}
              copiedLabel={tCommon('linkCopied')}
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <ShowTicketPurchasePanel
            showId={show.id}
            categories={show.ticketCategories}
            locale={appLocale}
            labels={{
              soldOut: tEvents('soldOut'),
              subtotal: tCheckout('subtotal'),
              serviceFee: tCheckout('serviceFee'),
              total: tCheckout('total'),
              getTickets: tEvents('getTickets'),
              selectTickets: tCheckout('selectTickets'),
              fromPrice: tEvents('startingFrom'),
            }}
          />
        </div>
      </div>
    </article>
  );
}
