'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Menu, Search } from 'lucide-react';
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
 * Shared top nav:
 * - Desktop: inline search form + Events, Tours, My Tickets + LocaleSwitcher
 * - Mobile: search layer (Sheet) + LocaleSwitcher + drawer Sheet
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
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const mobileLinks = links.filter((l) => !l.hideOnMobileMenu);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    router.push(`/${locale}${routes.events()}${q ? `?q=${encodeURIComponent(q)}` : ''}`);
  };

  return (
    <header className="sticky top-0 z-[var(--z-nav)] border-b border-border bg-background">
      <div className={`mx-auto flex h-16 items-center justify-between gap-4 px-4 sm:px-6 ${maxWidthClassName}`}>
        <div className="flex items-center gap-3">
          <Link href={`/${locale}`} className="font-display text-xl font-bold tracking-tight text-foreground">
            VENUO
          </Link>
          {badge && (
            <span className="rounded-[var(--radius-control)] bg-muted px-2 py-0.5 text-xs font-semibold text-muted-foreground">
              {badge}
            </span>
          )}
        </div>

        <div className="hidden items-center gap-4 sm:flex">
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
                className="h-9 w-56 pl-9 text-sm"
              />
            </form>
          )}
          <nav aria-label={t('events')} className="flex items-center gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <LocaleSwitcher />
        </div>

        <div className="flex items-center gap-1 sm:hidden">
          {showSearch && (
            <Sheet open={searchOpen} onOpenChange={setSearchOpen}>
              <SheetTrigger asChild>
                <Button type="button" variant="ghost" size="icon" aria-label={t('searchLabel')}>
                  <Search className="h-5 w-5" aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom">
                <SheetHeader>
                  <SheetTitle>{t('searchLabel')}</SheetTitle>
                </SheetHeader>
                <form onSubmit={handleSearch} role="search" className="mt-4 flex flex-col gap-3">
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t('searchPlaceholder')}
                    aria-label={t('searchLabel')}
                    autoFocus
                  />
                  <Button type="submit">{t('searchLabel')}</Button>
                </form>
              </SheetContent>
            </Sheet>
          )}
          <LocaleSwitcher />
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button type="button" variant="ghost" size="icon" aria-label={t('events')}>
                <Menu className="h-5 w-5" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>VENUO</SheetTitle>
              </SheetHeader>
              <nav className="mt-4 flex flex-col gap-1">
                {mobileLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className="min-h-[var(--touch-target-min)] rounded-[var(--radius-control)] px-3 py-2 text-base font-medium text-foreground hover:bg-muted"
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
