import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { NextIntlClientProvider } from 'next-intl';
import enMessages from '@/messages/en.json';
import { MOCK_CITY_SHOWS } from '@/services/mocks/fixtures';
import { ShowTicketPurchasePanel } from './show-ticket-selector';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

describe('ShowTicketPurchasePanel (C9 light Buy surface & focus/ARIA)', () => {
  it('renders the desktop Buy panel with data-theme="light" and mobile Get tickets trigger', () => {
    const show = MOCK_CITY_SHOWS[0]!;
    const html = renderToStaticMarkup(
      <NextIntlClientProvider locale="en" messages={enMessages}>
        <ShowTicketPurchasePanel
          showId={show.id}
          categories={show.ticketCategories}
          locale="en"
          labels={{
            soldOut: 'Sold Out',
            subtotal: 'Subtotal',
            serviceFee: 'Service fee',
            total: 'Total',
            getTickets: 'Get Tickets',
            selectTickets: 'Select tickets',
            fromPrice: 'From',
          }}
        />
      </NextIntlClientProvider>,
    );

    expect(html).toContain('data-theme="light"');
    expect(html).toContain('Get Tickets');
    expect(html).toContain('aria-haspopup="dialog"');
    expect(html).toContain('aria-expanded="false"');
  });
});
