'use client';

import { useState, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Badge } from '@venuo/ui';
import { ToghuHeroEdge } from '@/components/venuo/toghu';

export interface HeroSlide {
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaLabel: string;
  heroImageUrl: string;
  heroImageAlt: string;
  placeholderNotice?: string;
}

// Fictional sample data using high-quality, cinematic stock imagery
const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    heroBadge: "Featured Event",
    heroTitle: "Live Music & Cultural Festivals",
    heroSubtitle: "Experience the rhythm of Africa. Discover top artists and unforgettable live performances in your city.",
    heroCtaLabel: "Explore Music Events",
    heroImageUrl: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2070&auto=format&fit=crop",
    heroImageAlt: "Vibrant live music concert with stage lighting and an energetic crowd",
  },
  {
    heroBadge: "Trending Now",
    heroTitle: "Stand-up Comedy & Nightlife",
    heroSubtitle: "Laugh the night away. Join the best comedians and entertainment shows happening this weekend.",
    heroCtaLabel: "View Comedy Shows",
    heroImageUrl: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?q=80&w=2070&auto=format&fit=crop",
    heroImageAlt: "Comedian performing on stage under a spotlight",
  },
  {
    heroBadge: "Business & Tech",
    heroTitle: "Innovation & Networking Conferences",
    heroSubtitle: "Connect with founders, creators, and industry leaders shaping the future of business in Africa.",
    heroCtaLabel: "Discover Conferences",
    heroImageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop",
    heroImageAlt: "Professional business conference with attendees networking",
  },
  {
    heroBadge: "Sports & Lifestyle",
    heroTitle: "Local Tournaments & Food Festivals",
    heroSubtitle: "Celebrate community, culture, and competition. Find the best local lifestyle events near you.",
    heroCtaLabel: "Browse Lifestyle Events",
    heroImageUrl: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=2069&auto=format&fit=crop",
    heroImageAlt: "Lively outdoor food and cultural festival with people gathering",
  },
];

interface HomeHeroProps {
  slides?: HeroSlide[];
}

export function HomeHero({ slides = DEFAULT_HERO_SLIDES }: HomeHeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, [slides.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  const currentSlide = slides[currentIndex];

  return (
    <section
      role="group"
      aria-roledescription="carousel"
      aria-label="Featured events carousel"
      className="relative w-full overflow-hidden rounded-[var(--radius-card)] bg-surface shadow-[var(--shadow-lg)] sm:rounded-[var(--radius-sheet)]"
    >
      <div className="relative w-full aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]">
        {/* Image with subtle fade transition */}
        <div className="absolute inset-0 transition-opacity duration-500 ease-in-out">
          <Image
            key={currentSlide.heroImageUrl}
            src={currentSlide.heroImageUrl}
            alt={currentSlide.heroImageAlt}
            fill
            priority={currentIndex === 0} // Only prioritize the first slide for LCP
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Approved Cinematic Scrim for legibility + subtle brand tint */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage: 'var(--scrim-image), linear-gradient(to top, var(--venuo-indigo-900) 0%, transparent 50%)'
          }}
        />

        {/* Top Bar: Badge & Placeholder Notice */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-start justify-between sm:top-6 sm:left-6 sm:right-6">
          {/* Gold badge with Indigo text for passing contrast (Directive 4.1.3) */}
          <Badge
            variant="accent"
            className="bg-accent text-accent-foreground uppercase tracking-wider text-[10px] sm:text-xs font-bold shadow-sm"
          >
            {currentSlide.heroBadge}
          </Badge>

          {currentSlide.placeholderNotice && (
            <div className="rounded-[var(--radius-control)] bg-surface/90 px-3 py-1.5 text-[11px] font-medium text-foreground shadow-sm border border-border/50">
              {currentSlide.placeholderNotice}
            </div>
          )}
        </div>

        {/* Bottom Content Overlay */}
        <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-start gap-4 p-5 sm:gap-5 sm:p-8 lg:p-10">
          <div className="space-y-3 sm:space-y-4">
            {/* Display font strictly for the hero headline (Directive 4.1.10) */}
            <h1
              key={`title-${currentIndex}`}
              className="venuo-enter font-display font-bold text-3xl leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl lg:max-w-3xl"
            >
              {currentSlide.heroTitle}
            </h1>

            {/* Interface font for readability, capped width for optimal line length */}
            <p
              key={`subtitle-${currentIndex}`}
              className="venuo-enter font-sans text-base text-white/85 leading-relaxed max-w-[600px] sm:text-lg lg:text-xl"
              style={{ animationDelay: '50ms' }}
            >
              {currentSlide.heroSubtitle}
            </p>
          </div>

          {/* Primary Laterite Action (Directive: One primary action per screen) */}
          <Link
            href="#featured-shows"
            key={`cta-${currentIndex}`}
            className="venuo-enter group mt-2 inline-flex min-h-[var(--touch-target-min)] items-center justify-center gap-2 rounded-[var(--radius-control)] bg-primary px-6 py-3.5 font-sans text-sm font-semibold text-primary-foreground shadow-[var(--shadow-md)] transition-all hover:bg-primary-hover hover:shadow-lg active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-black/50 sm:text-base"
            style={{ animationDelay: '100ms' }}
            aria-label={currentSlide.heroCtaLabel}
          >
            <span>{currentSlide.heroCtaLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Navigation Controls (User-controlled, NO auto-advance per Directive 7.1) */}
        <div className="absolute inset-x-0 top-1/2 z-30 flex -translate-y-1/2 justify-between px-2 sm:px-4 pointer-events-none">
          <button
            type="button"
            onClick={goToPrevious}
            aria-label="Previous slide"
            className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next slide"
            className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        {/* Dot Indicators */}
        <div className="absolute bottom-24 right-5 z-30 flex gap-2 sm:bottom-32 sm:right-8">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentIndex ? 'true' : 'false'}
              className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex
                ? 'w-6 bg-accent'
                : 'w-2 bg-white/50 hover:bg-white/80'
                }`}
            />
          ))}
        </div>

        {/* Cultural Signature: Toghu Hero Edge */}
        <div className="absolute bottom-0 left-0 right-0 z-30 pointer-events-none">
          <ToghuHeroEdge className="text-accent/40 sm:text-accent/30" />
        </div>
      </div>
    </section>
  );
}