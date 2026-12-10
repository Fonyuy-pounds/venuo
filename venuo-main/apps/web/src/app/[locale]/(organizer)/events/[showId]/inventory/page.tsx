import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { Heading } from '@/components/venuo/typography';
import { InventoryTable } from '@/features/organizer/inventory-table';
import { apiClient } from '@/services/api-client';

export default async function InventoryPage({
  params,
}: {
  params: Promise<{ locale: string; showId: string }>;
}) {
  const { locale, showId } = await params;
  const t = await getTranslations({ locale, namespace: 'organizer' });

  let show;
  try {
    show = await apiClient.getCityShowById(showId);
  } catch {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <Heading as="h1">
        {t('inventoryTitle')} — {show.title}
      </Heading>
      <InventoryTable categories={show.ticketCategories} />
    </div>
  );
}
