'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalendarDays, Home, Ticket, User } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@venuo/ui';
import { routes } from '@/lib/routes';
import type { AppLocale } from '@/i18n/routing';

/**
 * C9 Mobile Bottom Bar: Home, Events, Tickets, Account.
 * Hidden on City Show pages (replaced by sticky "Get tickets" bar),
 * Checkout, Payment Waiting, Ticket Pass, Organizer, Manual Lookup, and Admin.
 */
export function MobileBottomBar({ locale }: { locale: AppLocale }) {
  const pathname = usePathname() ?? '';
  const t = useTranslations('nav');

  const isHidden =
    pathname.includes('/shows/') ||
    pathname.includes('/checkout') ||
    /\/tickets\/[^/]+/.test(pathname) ||
    pathname.includes('/organizer') ||
    pathname.includes('/scanner') ||
    pathname.includes('/admin');

  if (isHidden) return null;

  const items = [
    { href: `/${locale}`, label: t('home'), Icon: Home, exact: true },
    { href: `/${locale}${routes.events()}`, label: t('events'), Icon: CalendarDays, exact: false },
    { href: `/${locale}${routes.accountTickets()}`, label: t('ticketsShort'), Icon: Ticket, exact: false },
    { href: `/${locale}${routes.account()}`, label: t('account'), Icon: User, exact: true },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-[var(--z-sticky)] border-t border-border bg-background sm:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4">
        {items.map(({ href, label, Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex min-h-[var(--touch-target-min)] flex-col items-center justify-center gap-0.5 px-2 py-2 text-[11px] font-medium transition-colors',
                active ? 'text-accent' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span className="truncate">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
