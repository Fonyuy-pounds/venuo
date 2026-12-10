import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@venuo/ui';
import { RevealOnScroll } from '@/components/venuo/motion';

interface HomeHeroProps {
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaLabel: string;
  heroImageUrl: string;
  heroImageAlt: string;
  placeholderNotice?: string;
}

/**
 * Cinematic full-width hero banner for the home page.
 * Exactly one RevealOnScroll is used here — per the motion rule (1–2 max per page).
 * Uses next/image with priority + fill for LCP optimisation.
 */
export function HomeHero({
  heroBadge,
  heroTitle,
  heroSubtitle,
  heroCtaLabel,
  heroImageUrl,
  heroImageAlt,
  placeholderNotice,
}: HomeHeroProps) {
  return (
    <RevealOnScroll>
      <section
        aria-label={heroTitle}
        className="relative w-full overflow-hidden rounded-[var(--radius-card)] bg-muted shadow-[var(--shadow-lg)]"
      >
        {/* 4:5 on mobile, 16:10 on sm+ — matches Stitch design */}
        <div className="relative w-full aspect-[4/5] sm:aspect-[16/10]">
          <Image
            src={heroImageUrl}
            alt={heroImageAlt}
            fill
            priority
            sizes="(max-width: 640px) 100vw, 100vw"
            className="object-cover object-center"
          />

          {/* §4.1.6: the one approved image scrim — not arbitrary Stitch-generated
              gradients. The second (horizontal) scrim had no approved equivalent and
              was dropped; revisit with design review if a side-fade is still needed. */}
          <div aria-hidden="true" className="absolute inset-0 bg-scrim-image" />

          {/* Content overlay */}
          {placeholderNotice && (
            <div className="absolute right-3 top-3 z-10 rounded-[var(--radius-control)] bg-surface/90 px-2.5 py-1 text-[11px] font-medium text-foreground">
              {placeholderNotice}
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-col items-start gap-3">
            <Badge variant="accent" className="uppercase tracking-wide text-xs font-semibold">
              {heroBadge}
            </Badge>

            <h1 className="font-display font-bold text-2xl sm:text-3xl leading-tight tracking-tight text-white">
              {heroTitle}
            </h1>

            <p className="font-sans text-sm text-white/85 leading-relaxed max-w-[320px]">
              {heroSubtitle}
            </p>

            <Link
              href="#featured-shows"
              className="mt-1 min-h-[var(--touch-target-min,44px)] px-5 py-2.5 rounded-[var(--radius-control)] bg-primary hover:bg-primary-hover text-primary-foreground font-sans font-semibold text-sm inline-flex items-center justify-center gap-2 shadow-[var(--shadow-md)] active:scale-[0.98] transition-transform touch-manipulation"
              aria-label={heroCtaLabel}
            >
              <span>{heroCtaLabel}</span>
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </RevealOnScroll>
  );
}
