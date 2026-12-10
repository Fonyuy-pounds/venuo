'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import {
  Badge,
  Button,
  Input,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@venuo/ui';
import { EmptyState } from '@/components/venuo/states';
import { Heading } from '@/components/venuo/typography';
import { formatDoualaDate, formatXAF } from '@/lib/format';
import { routes } from '@/lib/routes';
import type { AppLocale } from '@/i18n/routing';
import type { EventSummary } from '@/types/api';

const CITY_OPTIONS = [
  { slug: 'all', label: 'All' },
  { slug: 'bamenda', label: 'Bamenda' },
  { slug: 'douala', label: 'Douala' },
  { slug: 'yaounde', label: 'Yaoundé' },
  { slug: 'buea', label: 'Buea' },
] as const;

export function EventsCatalog({ events }: { events: EventSummary[] }) {
  const t = useTranslations('phaseB');
  const tEvents = useTranslations('events');
  const tNav = useTranslations('nav');
  const tHome = useTranslations('home');
  const locale = useLocale() as AppLocale;
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialQ = searchParams.get('q') ?? '';
  const initialCity = searchParams.get('city') ?? 'all';

  const [query, setQuery] = useState(initialQ);
  const [city, setCity] = useState(initialCity);
  const [sheetOpen, setSheetOpen] = useState(false);

  const syncUrl = (nextQ: string, nextCity: string) => {
    const params = new URLSearchParams();
    if (nextQ.trim()) params.set('q', nextQ.trim());
    if (nextCity && nextCity !== 'all') params.set('city', nextCity);
    const qs = params.toString();
    router.replace(`/${locale}${routes.events()}${qs ? `?${qs}` : ''}`);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((ev) => {
      const matchesCity = city === 'all' || ev.citySlug === city;
      const matchesQ =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.artistName.toLowerCase().includes(q) ||
        ev.cityName.toLowerCase().includes(q) ||
        ev.venueName.toLowerCase().includes(q);
      return matchesCity && matchesQ;
    });
  }, [events, query, city]);

  const clearAll = () => {
    setQuery('');
    setCity('all');
    syncUrl('', 'all');
  };

  const hasActiveFilters = query.trim() !== '' || city !== 'all';

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Heading as="h1">{t('eventsTitle')}</Heading>

        <div className="flex items-center gap-2">
          <Input
            value={query}
            onChange={(e) => {
              const next = e.target.value;
              setQuery(next);
              syncUrl(next, city);
            }}
            placeholder={tNav('searchPlaceholder')}
            aria-label={tNav('searchLabel')}
            className="sm:w-64"
          />

          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button type="button" variant="secondary" className="shrink-0">
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>{t('filtersButton')}</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom">
              <SheetHeader>
                <SheetTitle>{t('filtersButton')}</SheetTitle>
              </SheetHeader>
              <div className="mt-4 flex flex-col gap-4">
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={tHome('browseByCity')}>
                  {CITY_OPTIONS.map((opt) => {
                    const active = city === opt.slug;
                    return (
                      <Button
                        key={opt.slug}
                        type="button"
                        size="sm"
                        variant={active ? 'primary' : 'outline'}
                        onClick={() => {
                          setCity(opt.slug);
                          syncUrl(query, opt.slug);
                        }}
                      >
                        {opt.slug === 'all' ? tHome('allCities') : opt.label}
                      </Button>
                    );
                  })}
                </div>
                <Button type="button" onClick={() => setSheetOpen(false)}>
                  {t('applyFiltersAction', { count: filtered.length })}
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Removable filter chips */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2">
          {city !== 'all' && (
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => {
                setCity('all');
                syncUrl(query, 'all');
              }}
            >
              <span>{CITY_OPTIONS.find((c) => c.slug === city)?.label ?? city}</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          )}
          {query.trim() !== '' && (
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={() => {
                setQuery('');
                syncUrl('', city);
              }}
            >
              <span>{query.trim()}</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          )}
          <Button type="button" size="sm" variant="ghost" onClick={clearAll}>
            {t('clearFilters')}
          </Button>
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          title={t('noFilterResults')}
          action={
            <Button type="button" variant="secondary" onClick={clearAll}>
              {t('clearFilters')}
            </Button>
          }
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((show) => (
            <article
              key={show.id}
              className="group relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-card)] bg-surface shadow-[var(--shadow-md)]"
            >
              <Link
                href={`/${locale}${routes.cityShow(show.citySlug, show.showSlug)}`}
                className="absolute inset-0 z-10"
                aria-label={show.title}
              >
                <span className="sr-only">{show.title}</span>
              </Link>
              <Image
                src={show.heroImageUrl}
                alt={show.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-scrim-image" />
              <div className="pointer-events-none absolute left-3.5 top-3.5 z-20">
                <Badge variant="accent">{show.cityName}</Badge>
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col gap-1.5 p-4">
                <span className="text-xs text-white/80 tabular-nums">
                  {formatDoualaDate(
                    show.startsAtUtc,
                    locale,
                    {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    },
                    show.timeZone,
                  )}
                </span>
                <h2 className="font-display text-xl font-bold text-white venuo-wrap-anywhere">
                  {show.title}
                </h2>
                <span className="text-xs text-white/75">{show.venueName}</span>
                <span className="pt-1 font-sans text-sm font-semibold text-accent tabular-nums">
                  {tEvents('startingFrom')} {formatXAF(show.startingPriceXaf, locale)}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
