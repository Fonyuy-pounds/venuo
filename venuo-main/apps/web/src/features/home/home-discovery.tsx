'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import type { AppLocale } from '@/i18n/routing';
import type { EventSummary } from '@/types/api';
import { formatDoualaDate, formatXAF } from '@/lib/format';
import { routes } from '@/lib/routes';
import { EmptyState } from '@/components/venuo/states';
import { Badge, Button, Input } from '@venuo/ui';

const CITIES = [
  { slug: 'all', label: 'allCities' } as const,
  { slug: 'bamenda', label: 'Bamenda' },
  { slug: 'douala', label: 'Douala' },
  { slug: 'yaounde', label: 'Yaoundé' },
  { slug: 'buea', label: 'Buea' },
] as const;

type CitySlug = (typeof CITIES)[number]['slug'];

interface HomeDiscoveryProps {
  featuredShows: EventSummary[];
}

/**
 * C3 + C9 Home Discovery:
 * - Search bar directly under hero
 * - "This weekend in [Selected City]" (no geolocation prompt on load)
 * - Trending is intentionally omitted when no real sales data exists (C9)
 */
export function HomeDiscovery({ featuredShows }: HomeDiscoveryProps) {
  const t = useTranslations('home');
  const tNav = useTranslations('nav');
  const tEvents = useTranslations('events');
  const locale = useLocale() as AppLocale;
  const router = useRouter();
  const [selectedCity, setSelectedCity] = useState<CitySlug>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = featuredShows.filter((show) => {
    const matchesCity = selectedCity === 'all' || show.citySlug === selectedCity;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      show.title.toLowerCase().includes(q) ||
      show.artistName.toLowerCase().includes(q) ||
      show.cityName.toLowerCase().includes(q) ||
      show.venueName.toLowerCase().includes(q);
    return matchesCity && matchesQuery;
  });

  const activeCityName = CITIES.find((c) => c.slug === selectedCity);
  const weekendHeading =
    selectedCity === 'all' || !activeCityName
      ? t('weekendAllCities')
      : t('weekendInCity', { city: activeCityName.label });

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    router.push(`/${locale}${routes.events()}?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* ── Search bar directly under hero (C3) ─────────────────── */}
      <form onSubmit={handleSearchSubmit} className="flex gap-2" role="search">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={tNav('searchPlaceholder')}
            aria-label={tNav('searchLabel')}
            className="pl-9"
          />
        </div>
        <Button type="submit" variant="secondary">
          {tNav('searchLabel')}
        </Button>
      </form>

      {/* ── City filter chips (Browse by city) ──────────────────── */}
      <section aria-label={t('browseByCity')}>
        <div
          className="flex items-center gap-2.5 overflow-x-auto py-1 -mx-1 px-1"
          role="radiogroup"
          aria-label={t('browseByCity')}
        >
          {CITIES.map((city) => {
            const isActive = selectedCity === city.slug;
            const label = city.slug === 'all' ? t('allCities') : city.label;
            return (
              <button
                key={city.slug}
                type="button"
                role="radio"
                aria-checked={isActive}
                onClick={() => setSelectedCity(city.slug)}
                className={[
                  'min-h-[var(--touch-target-min,44px)] px-4 rounded-full font-sans text-sm whitespace-nowrap transition-colors touch-manipulation',
                  isActive
                    ? 'bg-accent text-accent-foreground font-semibold shadow-[var(--shadow-sm)]'
                    : 'bg-surface text-muted-foreground font-medium hover:bg-surface-elevated hover:text-foreground',
                ].join(' ')}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      {/* ── This weekend in selected city ───────────────────────── */}
      <section id="featured-shows" aria-label={weekendHeading}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-lg text-foreground tracking-tight">
            {weekendHeading}
          </h2>
          <span className="text-xs font-display font-medium text-accent uppercase tracking-wider">
            {t('selection')}
          </span>
        </div>

        {filtered.length === 0 ? (
          <EmptyState title={t('noShows')} />
        ) : (
          <div className="flex flex-col gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((show) => (
              <EventCard key={show.id} show={show} locale={locale} tEvents={tEvents} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// ─── EventCard ────────────────────────────────────────────────────────────────

interface EventCardProps {
  show: EventSummary;
  locale: AppLocale;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  tEvents: (key: string, ...args: any[]) => string;
}

function EventCard({ show, locale, tEvents }: EventCardProps) {
  const shortDate = formatDoualaDate(
    show.startsAtUtc,
    locale,
    {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    },
    show.timeZone,
  );

  const price = formatXAF(show.startingPriceXaf, locale);
  const href = `/${locale}${routes.cityShow(show.citySlug, show.showSlug)}`;

  return (
    <article className="group relative w-full aspect-[4/5] rounded-[var(--radius-card)] overflow-hidden bg-surface shadow-[var(--shadow-md)]">
      <Link href={href} className="absolute inset-0 z-10" aria-label={show.title}>
        <span className="sr-only">{show.title}</span>
      </Link>

      {/* Hero image */}
      <Image
        src={show.heroImageUrl}
        alt={show.title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500 motion-reduce:transition-none"
      />

      {/* §4.1.6: the one approved image scrim */}
      <div aria-hidden="true" className="absolute inset-0 bg-scrim-image" />

      {/* City badge — top left */}
      <div className="absolute top-3.5 left-3.5 z-20 pointer-events-none">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 text-accent text-xs font-display font-semibold">
          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-accent" />
          {show.cityName}
        </span>
      </div>

      {/* Sold out badge — top right */}
      {show.soldOut && (
        <div className="absolute top-3.5 right-3.5 z-20 pointer-events-none">
          <Badge variant="destructive" className="text-xs uppercase tracking-wide">
            {tEvents('soldOut')}
          </Badge>
        </div>
      )}

      {/* Card footer info */}
      <div className="absolute inset-x-0 bottom-0 p-4 flex flex-col gap-2 z-20 pointer-events-none">
        <div className="flex items-center gap-2 text-xs font-sans text-white/80 tabular-nums">
          <span>{shortDate}</span>
        </div>

        <h3 className="font-display font-bold text-xl leading-snug text-white venuo-wrap-anywhere">
          {show.title}
        </h3>

        <div className="flex items-center gap-1.5 text-xs font-sans text-white/70">
          <span className="truncate">{show.venueName}</span>
        </div>

        <div className="pt-2 mt-1 flex items-center justify-between border-t border-white/15">
          <span className="font-sans font-semibold text-sm text-accent tabular-nums">
            {tEvents('startingFrom')} {price}
          </span>
          <span
            aria-hidden="true"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-end text-white font-semibold"
          >
            →
          </span>
        </div>
      </div>
    </article>
  );
}
