import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { Badge, Button, Card, CardContent } from '@venuo/ui';
import { Body, Caption, Display, Heading } from './typography';
import { formatDoualaDate, formatXAF } from '@/lib/format';
import { routes } from '@/lib/routes';
import type { AppLocale } from '@/i18n/routing';
import type { PublicProfile } from '@/types/api';

export function PublicProfileView({
  profile,
  locale,
  labels,
}: {
  profile: PublicProfile;
  locale: AppLocale;
  labels: {
    verified: string;
    upcomingShows: string;
    startingFrom: string;
    getTickets: string;
  };
}) {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-6 sm:px-6 sm:py-10">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <Display>{profile.name}</Display>
          {profile.verified && (
            <Badge variant="success" className="inline-flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{labels.verified}</span>
            </Badge>
          )}
        </div>
        <Body muted className="max-w-2xl">
          {profile.bio}
        </Body>
      </div>

      <section aria-label={labels.upcomingShows} className="flex flex-col gap-4">
        <Heading as="h2">{labels.upcomingShows}</Heading>
        <div className="flex flex-col gap-3">
          {profile.upcomingShows.map((show) => (
            <Card key={show.id}>
              <CardContent className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center">
                <div className="flex flex-col gap-1">
                  <Heading as="h3">{show.title}</Heading>
                  <Caption>
                    {show.cityName} · {show.venueName} ·{' '}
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
                  </Caption>
                </div>
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <span className="font-sans text-sm font-semibold text-foreground tabular-nums">
                    {labels.startingFrom} {formatXAF(show.startingPriceXaf, locale)}
                  </span>
                  <Button asChild>
                    <Link href={`/${locale}${routes.cityShow(show.citySlug, show.showSlug)}`}>
                      {labels.getTickets}
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
