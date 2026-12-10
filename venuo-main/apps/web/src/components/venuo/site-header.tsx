'use client';

import { useState, useEffect, type FormEvent } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Menu, Search, User } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  Button,
  Input,
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@venuo/ui';
import { LocaleSwitcher } from './locale-switcher';
import { routes } from '@/lib/routes';
import type { AppLocale } from '@/i18n/routing';

export interface SiteHeaderLink {
  href: string;
  label: string;
  hideOnMobileMenu?: boolean;
}

export interface SiteHeaderProps {
  locale: AppLocale;
  links: SiteHeaderLink[];
  badge?: string;
  maxWidthClassName?: string;
  showSearch?: boolean;
}

/**
 * VENUO shared top navigation.
 *
 * Design rules (Directive C2, 4.1.10, 12):
 * - Logo uses Plus Jakarta Sans (interface font), not Bricolage Grotesque.
 *   Bricolage is reserved for hero headlines and artist/tour names only.
 * - One account entry point in the header (icon button).
 * - Search query lives in the URL so Back button and shareable links work (6.3).
 * - Menu button has a proper aria-label describing its action, not a page name.
 * - Touch targets are 44px minimum.
 * - Focus is never obscured by the sticky header (scroll-padding-top in globals.css).
 */
export function SiteHeader({
  locale,
  links,
  badge,
  maxWidthClassName = 'max-w-6xl',
  showSearch = false,
}: SiteHeaderProps) {
  const t = useTranslations('nav');
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Read the search query from the URL so it persists across navigation (Directive 6.3)
  const initialQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);

  // Keep local state in sync if the URL changes (e.g., browser back)
  useEffect(() => {
    setQuery(searchParams.get('q') ?? '');
  }, [searchParams]);

  // Close sheets when the route changes (prevents stale open state)
  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  const mobileLinks = links.filter((l) => !l.hideOnMobileMenu);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);

    const params = new URLSearchParams();
    if (q) params.set('q', q);

    const qs = params.toString();
    router.push(`/${locale}${routes.events()}${qs ? `?${qs}` : ''}`);
  };

  const accountHref = `/${locale}${routes.account()}`;

  return (
    <header
      className="sticky top-0 z-[var(--z-nav)] border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80"
    // Subtle blur for depth on scroll, but only where supported (no glassmorphism abuse)
    >
      <div
        className={`mx-auto flex h-14 items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 ${maxWidthClassName}`}
      >
        {/* ─── Left: Logo + optional badge ─── */}
        <div className="flex items-center gap-2">
          <Link
            href={`/${locale}`}
            className="font-sans text-xl font-bold tracking-tight text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:text-2xl"
            aria-label={t('homeLink', { defaultValue: 'VENUO — home' })}
          >
            VENUO
          </Link>
          {badge && (
            <span className="rounded-[var(--radius-control)] bg-muted px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              {badge}
            </span>
          )}
        </div>

        {/* ─── Right (desktop): Search + Nav links + Account + Locale ─── */}
        <div className="hidden items-center gap-5 sm:flex">
          {showSearch && (
            <form onSubmit={handleSearch} role="search" className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t('searchPlaceholder')}
                aria-label={t('searchLabel')}
                className="h-10 w-64 pl-9 text-sm"
              />
            </form>
          )}

          <nav aria-label={t('primaryNavLabel')} className="flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Account entry point (Directive C2) */}
          <Link
            href={accountHref}
            aria-label={t('account')}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <User className="h-4 w-4" aria-hidden="true" />
          </Link>

          <LocaleSwitcher />
        </div>

        {/* ─── Right (mobile): Search + Account + Menu ─── */}
        <div className="flex items-center gap-1 sm:hidden">
          {showSearch && (
            <Sheet open={searchOpen} onOpenChange={setSearchOpen}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={t('searchLabel')}
                  className="h-11 w-11"
                >
                  <Search className="h-5 w-5" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="rounded-t-2xl">
                <SheetHeader>
                  <SheetTitle>{t('searchLabel')}</SheetTitle>
                </SheetHeader>
                <form
                  onSubmit={handleSearch}
                  role="search"
                  className="mt-5 flex flex-col gap-3 px-1"
                >
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t('searchPlaceholder')}
                    aria-label={t('searchLabel')}
                    autoFocus
                    className="h-12 text-base"
                  />
                  <Button type="submit" size="lg" className="h-12">
                    {t('searchLabel')}
                  </Button>
                </form>
              </SheetContent>
            </Sheet>
          )}

          {/* Account (mobile) */}
          <Link
            href={accountHref}
            aria-label={t('account')}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <User className="h-5 w-5" aria-hidden="true" />
          </Link>

          {/* Mobile menu */}
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={t('openMenu')}
                aria-expanded={menuOpen}
                className="h-11 w-11"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm sm:w-80">
              <SheetHeader>
                <SheetTitle className="text-left">{t('menu')}</SheetTitle>
              </SheetHeader>
              <nav
                aria-label={t('primaryNavLabel')}
                className="mt-5 flex flex-col gap-1"
              >
                {mobileLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className="flex min-h-11 items-center rounded-lg px-3 py-2 text-base font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}