import Image from 'next/image';
import Link from 'next/link';
import { Calendar, MapPin, Users } from 'lucide-react';
import { Badge, Button, Card, CardContent, CardFooter, CardHeader, cn } from '@venuo/ui';
import { Caption, Heading, Price } from './typography';
import { formatDoualaDate, formatXAF } from '@/lib/format';
import type { AppLocale } from '@/i18n/routing';

export interface EventCardProps {
  title: string;
  cityName: string;
  venueName: string;
  startsAtUtc: string;
  startingPriceXaf: number;
  imageUrl: string;
  href: string;
  locale: AppLocale;
  startingFromLabel: string;
  ctaLabel: string;
  soldOut?: boolean;
  soldOutLabel?: string;
  className?: string;
}

export function EventCard({
  title,
  cityName,
  venueName,
  startsAtUtc,
  startingPriceXaf,
  imageUrl,
  href,
  locale,
  startingFromLabel,
  ctaLabel,
  soldOut = false,
  soldOutLabel = 'Sold Out',
  className,
}: EventCardProps) {
  return (
    <Card className={cn('group flex flex-col overflow-hidden', className)}>
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
        <Image
          src={imageUrl}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-[var(--duration-normal)] group-hover:scale-[1.02]"
        />
        {/* §4.1.6: the one approved image scrim — not an arbitrary gradient */}
        <div aria-hidden="true" className="absolute inset-0 bg-scrim-image" />
        <div className="absolute left-3 top-3">
          <Badge variant="accent">{cityName}</Badge>
        </div>
      </div>

      <CardHeader className="pb-2">
        <Caption className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{formatDoualaDate(startsAtUtc, locale)}</span>
        </Caption>
        <Heading as="h3" className="line-clamp-2">
          {title}
        </Heading>
        <Caption className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{venueName}</span>
        </Caption>
      </CardHeader>

      <CardFooter className="mt-auto flex items-center justify-between gap-3 pt-2">
        <div>
          <Caption>{startingFromLabel}</Caption>
          <div>
            {/* §4.1.3: Gold fails contrast on White/Ivory — never for price text */}
            <Price>{formatXAF(startingPriceXaf, locale)}</Price>
          </div>
        </div>
        {soldOut ? (
          <Badge variant="destructive">{soldOutLabel}</Badge>
        ) : (
          <Button size="sm" asChild>
            <Link href={href}>{ctaLabel}</Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

export interface TourCardProps {
  title: string;
  artistName: string;
  showsCount: number;
  showsLabel: string;
  dateRangeLabel: string;
  imageUrl: string;
  href: string;
  ctaLabel: string;
  className?: string;
}

export function TourCard({
  title,
  artistName,
  showsCount,
  showsLabel,
  dateRangeLabel,
  imageUrl,
  href,
  ctaLabel,
  className,
}: TourCardProps) {
  return (
    <Card className={cn('flex flex-col overflow-hidden', className)}>
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        <Image
          src={imageUrl}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
        {/* §4.1.6: the one approved image scrim — not an arbitrary gradient */}
        <div aria-hidden="true" className="absolute inset-0 bg-scrim-image" />
        <div className="absolute bottom-3 left-4 right-4">
          <Badge variant="accent">
            {showsCount} {showsLabel}
          </Badge>
        </div>
      </div>
      <CardHeader className="pb-2">
        <Caption>{artistName}</Caption>
        <Heading as="h3" className="line-clamp-2">
          {title}
        </Heading>
        <Caption>{dateRangeLabel}</Caption>
      </CardHeader>
      <CardFooter className="mt-auto pt-2">
        <Button variant="outline" size="sm" asChild className="w-full">
          <Link href={href}>{ctaLabel}</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export interface ArtistCardProps {
  name: string;
  originCity: string;
  genre: string;
  imageUrl: string;
  href: string;
  className?: string;
}

export function ArtistCard({
  name,
  originCity,
  genre,
  imageUrl,
  href,
  className,
}: ArtistCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        'group block rounded-[var(--radius-card)] border border-border bg-surface p-4 transition-colors hover:bg-muted/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
        className,
      )}
    >
      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-border bg-muted">
          <Image src={imageUrl} alt={name} fill sizes="64px" className="object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <Heading as="h4" className="truncate group-hover:underline">
            {name}
          </Heading>
          <Caption className="block truncate">
            {genre} · {originCity}
          </Caption>
        </div>
      </div>
    </Link>
  );
}

export interface ShowCardProps {
  cityName: string;
  venueName: string;
  startsAtUtc: string;
  availabilityLabel: string;
  available: boolean;
  href: string;
  ctaLabel: string;
  locale: AppLocale;
  className?: string;
}

export function ShowCard({
  cityName,
  venueName,
  startsAtUtc,
  availabilityLabel,
  available,
  href,
  ctaLabel,
  locale,
  className,
}: ShowCardProps) {
  return (
    <Card className={cn('flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center', className)}>
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center gap-2">
          <Heading as="h4">{cityName}</Heading>
          <Badge variant={available ? 'success' : 'destructive'}>{availabilityLabel}</Badge>
        </div>
        <Caption>
          {venueName} · {formatDoualaDate(startsAtUtc, locale)}
        </Caption>
      </div>
      <Button variant={available ? 'primary' : 'outline'} size="sm" disabled={!available} asChild={available}>
        {available ? <Link href={href}>{ctaLabel}</Link> : <span>{availabilityLabel}</span>}
      </Button>
    </Card>
  );
}

export interface OrganizerStatCardProps {
  label: string;
  value: string;
  helper?: string;
  icon?: 'users' | 'none';
  className?: string;
}

export function OrganizerStatCard({
  label,
  value,
  helper,
  icon = 'none',
  className,
}: OrganizerStatCardProps) {
  return (
    <Card className={className}>
      <CardContent className="flex flex-col gap-1.5 pt-5">
        <div className="flex items-center justify-between gap-2">
          <Caption>{label}</Caption>
          {icon === 'users' && <Users className="h-4 w-4 text-muted-foreground" aria-hidden="true" />}
        </div>
        <p className="font-display text-2xl font-bold tabular-nums tracking-tight sm:text-3xl">
          {value}
        </p>
        {helper && <Caption>{helper}</Caption>}
      </CardContent>
    </Card>
  );
}
