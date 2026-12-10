import Image from 'next/image';
import Link from 'next/link';
import { RevealOnScroll } from '@/components/venuo/motion';
import type { TourSummary } from '@/types/api';
import { routes } from '@/lib/routes';

interface TourSectionProps {
  tours: TourSummary[];
  locale: string;
  heading: string;
  viewTourLabel: string;
  showsLabel: (count: number) => string;
}

/**
 * Tour section — second (and last) RevealOnScroll on the home page.
 * Server component; no client interactivity needed.
 */
export function TourSection({ tours, locale, heading, viewTourLabel, showsLabel }: TourSectionProps) {
  if (tours.length === 0) return null;

  return (
    <RevealOnScroll>
      <section className="flex flex-col gap-3" aria-label={heading}>
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-lg text-foreground tracking-tight">
            {heading}
          </h2>
        </div>

        <div className="flex flex-col gap-5">
          {tours.map((tour) => (
            <TourCard
              key={tour.id}
              tour={tour}
              locale={locale}
              viewTourLabel={viewTourLabel}
              showsLabel={showsLabel}
            />
          ))}
        </div>
      </section>
    </RevealOnScroll>
  );
}

// ─── TourCard ────────────────────────────────────────────────────────────────

interface TourCardProps {
  tour: TourSummary;
  locale: string;
  viewTourLabel: string;
  showsLabel: (count: number) => string;
}

function TourCard({ tour, locale, viewTourLabel, showsLabel }: TourCardProps) {
  // Tours detail page is not yet implemented; link to the flagship Bamenda tour stop.
  const href = `/${locale}${routes.cityShow('bamenda', 'fonyuy-live-night-1')}`;

  return (
    <article className="group relative w-full aspect-video rounded-[var(--radius-card)] overflow-hidden bg-surface shadow-[var(--shadow-md)]">
      <Link href={href} className="absolute inset-0 z-10" aria-label={tour.title}>
        <span className="sr-only">
          {viewTourLabel}: {tour.title}
        </span>
      </Link>

      {/* Tour image */}
      <Image
        src={tour.imageUrl}
        alt={tour.title}
        fill
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 66vw"
        className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-500 motion-reduce:transition-none"
      />

      {/* §4.1.6: the one approved image scrim — not an arbitrary gradient */}
      <div aria-hidden="true" className="absolute inset-0 bg-scrim-image" />

      {/* Show count badge — top left */}
      <div className="absolute top-3 left-3 z-20 pointer-events-none">
        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-accent text-accent-foreground text-xs font-display font-semibold">
          {showsLabel(tour.showsCount)}
        </span>
      </div>

      {/* Tour info + CTA */}
      <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3 z-20 pointer-events-none">
        <div className="flex flex-col gap-1 min-w-0">
          <h3 className="font-display font-bold text-lg leading-tight text-white truncate">
            {tour.title}
          </h3>
          <p className="font-sans text-xs text-white/70 tabular-nums">{tour.dateRangeLabel}</p>
        </div>

        <span
          aria-hidden="true"
          className="min-h-[44px] min-w-[44px] shrink-0 rounded-[var(--radius-control)] bg-black/60 text-white inline-flex items-center justify-center"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </span>
      </div>
    </article>
  );
}
