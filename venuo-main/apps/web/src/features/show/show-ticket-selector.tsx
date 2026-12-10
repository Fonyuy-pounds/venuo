'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  Button,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@venuo/ui';
import { PriceSummary, TicketCategoryRow } from '@/components/venuo/ticket-selection';
import { Price } from '@/components/venuo/typography';
import { formatXAF } from '@/lib/format';
import { routes } from '@/lib/routes';
import type { AppLocale } from '@/i18n/routing';
import type { TicketCategory } from '@/types/api';

interface SelectorLabels {
  soldOut: string;
  subtotal: string;
  serviceFee: string;
  total: string;
  getTickets: string;
  selectTickets: string;
  fromPrice: string;
}

export function ShowTicketSelector({
  showId,
  categories,
  locale,
  labels,
  quantities: controlledQuantities,
  onChangeQuantity,
}: {
  showId: string;
  categories: TicketCategory[];
  locale: AppLocale;
  labels: Omit<SelectorLabels, 'selectTickets' | 'fromPrice'>;
  quantities?: Record<string, number>;
  onChangeQuantity?: (categoryId: string, qty: number) => void;
}) {
  const [internalQuantities, setInternalQuantities] = useState<Record<string, number>>({});
  const tCheckout = useTranslations('checkout');
  const router = useRouter();

  const quantities = controlledQuantities ?? internalQuantities;
  const setQty = (categoryId: string, qty: number) => {
    if (onChangeQuantity) {
      onChangeQuantity(categoryId, qty);
    } else {
      setInternalQuantities((prev) => ({ ...prev, [categoryId]: qty }));
    }
  };

  const subtotalXaf = categories.reduce(
    (sum, cat) => sum + cat.priceXaf * (quantities[cat.id] ?? 0),
    0,
  );

  return (
    <div className="flex flex-col gap-4">
      {categories.map((category) => (
        <TicketCategoryRow
          key={category.id}
          category={category}
          quantity={quantities[category.id] ?? 0}
          locale={locale}
          soldOutLabel={labels.soldOut}
          decreaseLabel={tCheckout('decreaseQuantity', { category: category.name })}
          increaseLabel={tCheckout('increaseQuantity', { category: category.name })}
          onChangeQuantity={(qty) => setQty(category.id, qty)}
        />
      ))}

      <PriceSummary
        subtotalXaf={subtotalXaf}
        serviceFeeNote={tCheckout('serviceFeeBackendNote')}
        locale={locale}
        labels={{
          subtotal: labels.subtotal,
          serviceFee: labels.serviceFee,
          total: labels.total,
        }}
      />

      <Button
        type="button"
        size="lg"
        disabled={subtotalXaf === 0}
        className="w-full"
        onClick={() => {
          const params = new URLSearchParams();
          for (const [categoryId, quantity] of Object.entries(quantities)) {
            if (quantity > 0) params.set(categoryId, String(quantity));
          }
          router.push(`/${locale}${routes.checkout(showId)}?${params.toString()}`);
        }}
      >
        {labels.getTickets}
      </Button>
    </div>
  );
}

/**
 * C9 Ticket Selection:
 * - Mobile (<1024px): sticky bottom bar opening a light-themed (`data-theme="light"`) Sheet.
 * - Desktop (>=1024px): sticky light-themed side panel.
 * - Both share one component state (`quantities`).
 */
export function ShowTicketPurchasePanel({
  showId,
  categories,
  locale,
  labels,
}: {
  showId: string;
  categories: TicketCategory[];
  locale: AppLocale;
  labels: SelectorLabels;
}) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [sheetOpen, setSheetOpen] = useState(false);

  const handleChange = (categoryId: string, qty: number) => {
    setQuantities((prev) => ({ ...prev, [categoryId]: qty }));
  };

  const minPriceXaf = categories.reduce(
    (min, c) => (c.priceXaf < min ? c.priceXaf : min),
    categories[0]?.priceXaf ?? 0,
  );

  return (
    <>
      {/* Desktop (>=1024px): sticky light-surface panel */}
      <div
        data-theme="light"
        className="hidden rounded-[var(--radius-card)] border border-border bg-background p-5 text-foreground lg:sticky lg:top-20 lg:block"
      >
        <h2 className="mb-4 font-display text-lg font-bold text-foreground">
          {labels.selectTickets}
        </h2>
        <ShowTicketSelector
          showId={showId}
          categories={categories}
          locale={locale}
          labels={labels}
          quantities={quantities}
          onChangeQuantity={handleChange}
        />
      </div>

      {/* Mobile (<1024px): sticky bottom CTA bar + light-themed bottom Sheet */}
      <div className="fixed inset-x-0 bottom-0 z-[var(--z-sticky)] border-t border-border bg-surface px-4 py-3 text-foreground lg:hidden">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground">{labels.fromPrice}</span>
            <Price className="text-base">{formatXAF(minPriceXaf, locale)}</Price>
          </div>
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button type="button" size="lg">
                {labels.getTickets}
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" data-theme="light" className="bg-background text-foreground">
              <SheetHeader>
                <SheetTitle>{labels.selectTickets}</SheetTitle>
              </SheetHeader>
              <div className="mt-4">
                <ShowTicketSelector
                  showId={showId}
                  categories={categories}
                  locale={locale}
                  labels={labels}
                  quantities={quantities}
                  onChangeQuantity={handleChange}
                />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </>
  );
}
