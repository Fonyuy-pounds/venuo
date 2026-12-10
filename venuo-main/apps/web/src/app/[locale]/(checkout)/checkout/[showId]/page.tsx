import { notFound } from 'next/navigation';
import { CheckoutFlow, type CheckoutSelection } from '@/features/checkout/checkout-flow';
import { apiClient } from '@/services/api-client';
import type { AppLocale } from '@/i18n/routing';

export default async function CheckoutPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; showId: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale, showId } = await params;
  const query = await searchParams;
  const appLocale = locale as AppLocale;

  let show;
  try {
    show = await apiClient.getCityShowById(showId);
  } catch {
    notFound();
  }

  const selection: CheckoutSelection[] = show.ticketCategories
    .map((category) => {
      const raw = query[category.id];
      const quantity = Number(Array.isArray(raw) ? raw[0] : raw) || 0;
      return {
        categoryId: category.id,
        categoryName: category.name,
        priceXaf: category.priceXaf,
        quantity,
      };
    })
    .filter((item) => item.quantity > 0);

  if (selection.length === 0) {
    notFound();
  }

  // Authoritative server-generated hold expiry (from reservation API in production).
  const holdExpiresAtUtc = new Date(Date.now() + 10 * 60 * 1000).toISOString();

  return (
    <CheckoutFlow
      show={show}
      selection={selection}
      locale={appLocale}
      holdExpiresAtUtc={holdExpiresAtUtc}
      holdDurationSeconds={600}
    />
  );
}
