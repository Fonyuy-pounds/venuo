'use client';

import { Card, CardContent, cn, QuantityStepper } from '@venuo/ui';
import { Caption, Heading, Price } from './typography';
import { formatXAF } from '@/lib/format';
import type { AppLocale } from '@/i18n/routing';
import type { TicketCategory } from '@/types/api';

export function TicketCategoryRow({
  category,
  quantity,
  locale,
  soldOutLabel,
  decreaseLabel,
  increaseLabel,
  onChangeQuantity,
}: {
  category: TicketCategory;
  quantity: number;
  locale: AppLocale;
  soldOutLabel: string;
  decreaseLabel: string;
  increaseLabel: string;
  onChangeQuantity: (nextQuantity: number) => void;
}) {
  const isSoldOut = category.availableQuantity <= 0;
  const maxAllowed = Math.min(category.availableQuantity, category.maxPerOrder);

  return (
    <div
      className={cn(
        'flex flex-col justify-between gap-4 rounded-[var(--radius-card)] border border-border bg-surface p-4 sm:flex-row sm:items-center',
        isSoldOut && 'opacity-70',
      )}
    >
      <div className="flex flex-col gap-1">
        <Heading as="h4">{category.name}</Heading>
        {category.description && <Caption>{category.description}</Caption>}
        {/* §4.1.3: Gold fails contrast on White/Ivory — never for price text */}
        <Price className="mt-1">{formatXAF(category.priceXaf, locale)}</Price>
      </div>

      {isSoldOut ? (
        <span className="inline-flex min-h-[var(--touch-target-min)] items-center rounded-[var(--radius-control)] bg-status-sold-out-bg px-3.5 py-2 font-sans text-sm font-semibold text-status-sold-out">
          {soldOutLabel}
        </span>
      ) : (
        <QuantityStepper
          value={quantity}
          max={maxAllowed}
          onChange={onChangeQuantity}
          decreaseLabel={decreaseLabel}
          increaseLabel={increaseLabel}
        />
      )}
    </div>
  );
}

export function PriceSummary({
  subtotalXaf,
  serviceFeeXaf,
  serviceFeeNote,
  locale,
  labels,
}: {
  subtotalXaf: number;
  serviceFeeXaf?: number;
  serviceFeeNote?: string;
  locale: AppLocale;
  labels: { subtotal: string; serviceFee: string; total: string };
}) {
  const totalXaf = subtotalXaf + (serviceFeeXaf ?? 0);

  return (
    <Card>
      <CardContent className="flex flex-col gap-3 pt-5">
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>{labels.subtotal}</span>
          <span className="tabular-nums">{formatXAF(subtotalXaf, locale)}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>{labels.serviceFee}</span>
          <span className="tabular-nums">
            {serviceFeeXaf !== undefined ? formatXAF(serviceFeeXaf, locale) : (serviceFeeNote ?? '—')}
          </span>
        </div>
        <div className="flex items-center justify-between border-t border-border pt-3">
          <span className="font-sans text-base font-semibold">{labels.total}</span>
          <Price>{formatXAF(totalXaf, locale)}</Price>
        </div>
      </CardContent>
    </Card>
  );
}
