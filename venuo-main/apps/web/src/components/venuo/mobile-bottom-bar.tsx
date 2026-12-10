'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalendarDays, Home, Ticket, User } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@venuo/ui';
import { routes } from '@/lib/routes';
import type { AppLocale } from '@/i18n/routing';

/**
 * VENUO Mobile Bottom Bar
 *
 * Design rules (Directive C9, 4.1.2, 10.2, 12):
 * - Items: Home, Events, Tickets, Account.
 * - Hidden on: City Show page (sticky "Get tickets" replaces it), Checkout,
 *   Payment Waiting, Ticket Pass view, Organizer, Scanner, Admin.
 * - Active state uses Laterite (primary), NOT Gold. Gold is for highlights only.
 * - Active icon has a subtle scale + pill indicator for a premium, alive feel.
 * - Top border is a toghu-inspired motif line (cultural signature).
 * - Touch targets are 44px minimum.
 * - Respects safe areas (home indicators on modern phones).
 * - ARIA label is translated.
 */

// Routes where the bottom bar must be hidden (Directive C9)
const HIDDEN_ROUTE_PREFIXES = [
  '/shows/',           // City show page (sticky CTA replaces it)
  '/checkout',         // Checkout flow
  '/payment',          // Payment waiting
  '/tickets/pass/',    // Ticket pass view (QR display)
  '/organizer',        // Organizer dashboard
  '/scanner',          // Staff scanner
  '/admin',            // Admin portal
];

function shouldHideBottomBar(pathname: string): boolean {
  return HIDDEN_ROUTE_PREFIXES.some((prefix) => pathname.startsWith(prefix));
}

export function MobileBottomBar({ locale }: { locale: AppLocale }) {
  const pathname = usePathname() ?? '';
  const t = useTranslations('nav');

  if (shouldHideBottomBar(pathname)) return null;

  const items = [
    {
      href: `/${locale}`,
      label: t('home'),
      Icon: Home,
      matchExact: true,
    },
    {
      href: `/${locale}${routes.events()}`,
      label: t('events'),
      Icon: CalendarDays,
      matchExact: false,
    },
    {
      href: `/${locale}${routes.accountTickets()}`,
      label: t('ticketsShort'),
      Icon: Ticket,
      matchExact: false,
    },
    {
      href: `/${locale}${routes.account()}`,
      label: t('account'),
      Icon: User,
      matchExact: true,
    },
  ];

  return (
    <nav
      aria-label={t('mobileNav')}
      className="fixed inset-x-0 bottom-0 z-[var(--z-sticky)] sm:hidden"
    >
      {/* Toghu-inspired motif line (cultural signature) */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-primary/40"
      />

      {/* Main bar */}
      <div className="border-t border-border bg-background pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto grid max-w-md grid-cols-4">
          {items.map(({ href, label, Icon, matchExact }) => {
            const isActive = matchExact
              ? pathname === href
              : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'group relative flex min-h-11 flex-col items-center justify-center gap-1 px-2 py-2 transition-colors',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
                )}
              >
                {/* Active pill indicator (signature touch) */}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 top-1 h-1 rounded-full bg-primary/20 transition-all"
                  />
                )}

                {/* Icon with subtle scale on active */}
                <Icon
                  className={cn(
                    'h-5 w-5 transition-all duration-200',
                    isActive
                      ? 'scale-110 text-primary'
                      : 'text-muted-foreground group-hover:text-foreground group-active:scale-95',
                  )}
                  aria-hidden="true"
                  strokeWidth={isActive ? 2.5 : 2}
                />

                {/* Label */}
                <span
                  className={cn(
                    'text-[11px] font-medium leading-tight transition-colors',
                    isActive ? 'text-primary' : 'text-muted-foreground',
                  )}
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}