'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Calendar, MapPin } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { AppLocale } from '@/i18n/routing';
import type { TourSummary } from '@/types/api';
import { routes } from '@/lib/routes';
import { Button } from '@venuo/ui';
import { Heading } from '@/components/venuo/typography';

interface TourSectionProps {
  tours: TourSummary[];
  locale: AppLocale;
  heading: string;
  viewTourLabel: string;
}

export function TourSection({ tours, locale, heading, viewTourLabel }: TourSectionProps) {
  const t = useTranslations('home');

  return (
    <section aria-label={heading} className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <Heading as="h2">{heading}</Heading>
        <Link
          href={`/${locale}${routes.tours()}`}
          className="text-sm font-medium text-accent transition-colors hover:text-accent/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
        >
          {t('viewAllTours')}
        </Link>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 -mx-1 px-1 scrollbar-hide snap-x snap-mandatory">
        {tours.map((tour) => (
          <Link
            key={tour.id}
            href={`/${locale}${routes.tour(tour.slug)}`}
            className="group relative flex snap-start shrink-0 w-[280px] flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-surface transition-all hover:border-border-strong hover:shadow-[var(--shadow-md)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-[320px]"
          >
            <div className="relative h-40 w-full">
              <Image
                src={tour.imageUrl}
                alt={tour.title}
                fill
                sizes="(max-width: 640px) 280px, 320px"
                className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-scrim-image" />
            </div>

            <div className="flex flex-1 flex-col gap-3 p-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-accent">
                  {tour.artistName}
                </p>
                <h3 className="font-display text-lg font-bold leading-tight text-foreground group-hover:text-primary transition-colors">
                  {tour.title}
                </h3>
              </div>

              <div className="mt-auto flex flex-col gap-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>{tour.dateRangeLabel}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>{tour.showsCount} {tour.showsCount === 1 ? t('tourShowsLabel_one') : t('tourShowsLabel_other')}</span>
                </div>
              </div>

              <Button variant="outline" className="mt-2 w-full group-hover:border-primary group-hover:text-primary transition-colors">
                {viewTourLabel}
              </Button>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}