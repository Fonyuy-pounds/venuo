import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Facebook, Instagram, Twitter, Mail } from 'lucide-react';
import { routes } from '@/lib/routes';
import { ToghuDivider } from '@/components/venuo/toghu';
import type { AppLocale } from '@/i18n/routing';

interface PublicFooterProps {
  locale: AppLocale;
}

export function PublicFooter({ locale }: PublicFooterProps) {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-auto border-t border-border bg-surface text-foreground">
      {/* Cultural Signature: Subtle Toghu motif at the top edge */}
      <div className="absolute inset-x-0 top-0 h-px">
        <ToghuDivider variant="light" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        {/* Top Section: Brand, Socials & Organizer CTA */}
        <div className="mb-12 flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <div className="mb-3 font-display text-2xl font-bold tracking-tight text-foreground">
              VENUO
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t('tagline')}
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-4">
              <a
                href="#"
                aria-label="Facebook"
                className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Organizer CTA Card */}
          <div className="rounded-[var(--radius-card)] border border-border bg-background p-6 sm:max-w-xs">
            <p className="mb-2 text-sm font-semibold text-foreground">
              {t('organizerTitle')}
            </p>
            <p className="mb-4 text-sm text-muted-foreground">
              {t('organizerSubtitle')}
            </p>
            <Link
              href={`/${locale}${routes.forOrganizers()}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-[var(--radius-control)] bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              {t('organizerCta')}
            </Link>
          </div>
        </div>

        {/* Middle Section: Navigation Grid */}
        <div className="mb-12 grid gap-8 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t('discover')}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href={`/${locale}${routes.events()}`} className="text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
                  {tNav('events')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}${routes.tours()}`} className="text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
                  {tNav('tours')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}${routes.cities()}`} className="text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
                  {tNav('cities')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t('support')}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href={`/${locale}${routes.help()}`} className="text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
                  {tNav('help')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}${routes.contact()}`} className="text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
                  {tNav('contact')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t('legal')}
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href={`/${locale}${routes.terms()}`} className="text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
                  {tNav('terms')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}${routes.privacy()}`} className="text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
                  {tNav('privacy')}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}${routes.refundPolicy()}`} className="text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded">
                  {tNav('refundPolicy')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Trust & Payment Badges */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t('securePayments')}
            </h3>
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 rounded border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" /> MTN MoMo
              </div>
              <div className="flex items-center gap-2 rounded border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" /> Orange Money
              </div>
              <div className="flex items-center gap-2 rounded border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-info" aria-hidden="true" /> Cards
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Location & Copyright */}
        <div className="flex flex-col gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{tNav('footerLocation')}</span>
          </div>
          <span>{t('copyright', { year: currentYear })}</span>
        </div>
      </div>
    </footer>
  );
}