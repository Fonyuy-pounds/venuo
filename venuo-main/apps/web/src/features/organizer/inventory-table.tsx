'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Input, Switch, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@venuo/ui';
import { Caption } from '@/components/venuo/typography';
import type { TicketCategory } from '@/types/api';

interface Row extends TicketCategory {
  onSale: boolean;
}

export function InventoryTable({ categories }: { categories: TicketCategory[] }) {
  const t = useTranslations('organizer');
  const [rows, setRows] = useState<Row[]>(categories.map((c) => ({ ...c, onSale: c.availableQuantity > 0 })));

  const update = (id: string, patch: Partial<Row>) =>
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  return (
    <div className="flex flex-col gap-2">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>{t('categoryColumn')}</TableHead>
            <TableHead>{t('priceColumn')}</TableHead>
            <TableHead>{t('availableColumn')}</TableHead>
            <TableHead>{t('maxPerOrderColumn')}</TableHead>
            <TableHead>{t('onSaleColumn')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="font-medium text-foreground">{row.name}</TableCell>
              <TableCell>
                <Input
                  type="number"
                  inputMode="numeric"
                  value={row.priceXaf}
                  onChange={(e) => update(row.id, { priceXaf: Number(e.target.value) || 0 })}
                  className="w-28"
                  aria-label={`${t('priceColumn')} — ${row.name}`}
                />
              </TableCell>
              <TableCell>
                <Input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  value={row.availableQuantity}
                  onChange={(e) => update(row.id, { availableQuantity: Math.max(0, Number(e.target.value) || 0) })}
                  className="w-24"
                  aria-label={`${t('availableColumn')} — ${row.name}`}
                />
              </TableCell>
              <TableCell className="tabular-nums text-muted-foreground">{row.maxPerOrder}</TableCell>
              <TableCell>
                <Switch
                  checked={row.onSale}
                  onCheckedChange={(checked) => update(row.id, { onSale: checked })}
                  aria-label={`${t('onSaleColumn')} — ${row.name}`}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Caption>{t('soldTrackingNote')}</Caption>
    </div>
  );
}
