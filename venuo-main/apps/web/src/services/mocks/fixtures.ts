import type {
  CityShow,
  EventSummary,
  HomeDiscoveryResponse,
  OrderInitiation,
  PaymentStatusResponse,
  PublicProfile,
  Ticket,
  TourDetail,
  TourSummary,
} from '@/types/api';

export const MOCK_CITY_SHOWS: CityShow[] = [
  {
    id: 'show-bamenda-001',
    citySlug: 'bamenda',
    cityName: 'Bamenda',
    showSlug: 'kora-pulse-night-1',
    title: 'Kora Pulse — Sample Night 1',
    artistName: 'Kora Pulse',
    organizerName: 'Nkom Sound Collective',
    venueName: 'Horizon Sample Hall',
    startsAtUtc: '2026-12-12T19:00:00.000Z',
    doorsOpenUtc: '2026-12-12T17:30:00.000Z',
    timeZone: 'Africa/Douala',
    description:
      'Sample prototype event: an evening of acoustic kora, percussion, and contemporary live music.',
    lineup: ['Kora Pulse (Sample)', 'Bantu Echoes (Sample)', 'DJ Nkom (Sample)'],
    accessInfo: 'Sample venue location — 10 minutes from city center. Parking available on site.',
    ageAndEntryInfo: 'All ages welcome. Doors close 45 minutes after headliner set begins. Valid QR or short code required.',
    refundPolicySummary:
      'Tickets are non-refundable unless the event is cancelled or rescheduled by the organizer.',
    heroImageUrl: '/placeholders/show-hero-placeholder.svg',
    ticketCategories: [
      {
        id: 'cat-std',
        name: 'Standard',
        description: 'General admission standing & gallery',
        priceXaf: 5000,
        availableQuantity: 180,
        maxPerOrder: 6,
      },
      {
        id: 'cat-vip',
        name: 'VIP Lounge',
        description: 'Priority entry & reserved front section',
        priceXaf: 15000,
        availableQuantity: 24,
        maxPerOrder: 4,
      },
      {
        id: 'cat-table',
        name: 'Table (4 Guests)',
        description: 'Dedicated table service',
        priceXaf: 75000,
        availableQuantity: 0,
        maxPerOrder: 2,
      },
    ],
  },
];

export const MOCK_TICKETS: Ticket[] = [
  {
    id: 'tkt-demo-001',
    shortCode: 'VNU-8492-VIP',
    orderRef: 'VNU-2026-849201',
    showId: 'show-bamenda-001',
    citySlug: 'bamenda',
    showSlug: 'kora-pulse-night-1',
    showTitle: 'Kora Pulse — Sample Night 1',
    artistName: 'Kora Pulse',
    cityName: 'Bamenda',
    venueName: 'Horizon Sample Hall',
    startsAtUtc: '2026-12-12T19:00:00.000Z',
    timeZone: 'Africa/Douala',
    categoryName: 'VIP Lounge',
    holderName: 'Talla Mireille',
    pricePaidXaf: 15000,
    status: 'VALID',
    qrPayload: 'VNU:1:tkt-demo-001:sig-demo-only',
  },
];

export const MOCK_PAYMENT_STATUSES: Record<string, PaymentStatusResponse> = {
  'VNU-2026-849201': {
    orderRef: 'VNU-2026-849201',
    status: 'SUCCESSFUL',
    updatedAtUtc: '2026-11-28T02:00:00.000Z',
    ticketIds: ['tkt-demo-001'],
  },
};

/**
 * Mock-only, in-memory order simulation: createOrder() seeds PENDING here,
 * then getPaymentStatus() flips it to SUCCESSFUL after a few polls so the real
 * polling UI (usePaymentStatus) has something genuine to transition through.
 * None of this exists once apps/api is real — see docs/decisions.
 */
const PENDING_ORDER_POLL_COUNTS = new Map<string, number>();

export function mockCreateOrder(totalXaf: number): OrderInitiation {
  const orderRef = `VNU-MOCK-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const expiresAtUtc = new Date(Date.now() + 10 * 60 * 1000).toISOString();
  MOCK_PAYMENT_STATUSES[orderRef] = {
    orderRef,
    status: 'PENDING',
    updatedAtUtc: new Date().toISOString(),
    expiresAtUtc,
    holdDurationSeconds: 600,
  };
  PENDING_ORDER_POLL_COUNTS.set(orderRef, 0);
  return {
    orderRef,
    status: 'INITIATED',
    totalXaf,
    serviceFeeXaf: 0,
    expiresAtUtc,
    holdDurationSeconds: 600,
  };
}

export function mockAdvancePaymentStatus(orderRef: string): PaymentStatusResponse | undefined {
  const current = MOCK_PAYMENT_STATUSES[orderRef];
  if (!current || current.status !== 'PENDING') return current;

  const polls = (PENDING_ORDER_POLL_COUNTS.get(orderRef) ?? 0) + 1;
  PENDING_ORDER_POLL_COUNTS.set(orderRef, polls);

  if (polls >= 3) {
    MOCK_PAYMENT_STATUSES[orderRef] = {
      ...current,
      status: 'SUCCESSFUL',
      updatedAtUtc: new Date().toISOString(),
      ticketIds: ['tkt-demo-001'],
    };
  }
  return MOCK_PAYMENT_STATUSES[orderRef];
}

// ─── Home Discovery Fixtures ───────────────────────────────────────────────────

const MOCK_FEATURED_SHOWS: EventSummary[] = [
  {
    id: 'show-bamenda-001',
    citySlug: 'bamenda',
    cityName: 'Bamenda',
    showSlug: 'kora-pulse-night-1',
    title: 'Kora Pulse — Sample Night 1',
    artistName: 'Kora Pulse',
    venueName: 'Horizon Sample Hall',
    startsAtUtc: '2026-12-12T19:00:00.000Z',
    timeZone: 'Africa/Douala',
    startingPriceXaf: 5000,
    heroImageUrl: '/placeholders/bamenda-concert-hero.png',
    soldOut: false,
  },
  {
    id: 'show-douala-001',
    citySlug: 'douala',
    cityName: 'Douala',
    showSlug: 'afro-soul-nights',
    title: 'Afro-Soul Sample Night',
    artistName: 'Soraia K.',
    venueName: 'Studio Sample Douala',
    startsAtUtc: '2026-12-19T20:00:00.000Z',
    timeZone: 'Africa/Douala',
    startingPriceXaf: 10000,
    heroImageUrl: '/placeholders/show-hero-placeholder.svg',
    soldOut: false,
  },
  {
    id: 'show-yaounde-001',
    citySlug: 'yaounde',
    cityName: 'Yaoundé',
    showSlug: 'echo-quartet-night',
    title: 'Echo Quartet Sample Night',
    artistName: 'Bantu Echoes',
    venueName: 'Unity Sample Hall',
    startsAtUtc: '2026-12-26T19:30:00.000Z',
    timeZone: 'Africa/Douala',
    startingPriceXaf: 7500,
    heroImageUrl: '/placeholders/show-hero-placeholder.svg',
    soldOut: false,
  },
];

const MOCK_FEATURED_TOURS: TourSummary[] = [
  {
    id: 'tour-sample-2026',
    slug: 'kora-pulse-sample-tour-2026',
    title: 'Kora Pulse — Sample Tour 2026',
    artistName: 'Kora Pulse',
    showsCount: 4,
    dateRangeLabel: '12–28 Dec 2026',
    imageUrl: '/placeholders/show-hero-placeholder.svg',
  },
];

export const MOCK_HOME_DISCOVERY: HomeDiscoveryResponse = {
  featuredShows: MOCK_FEATURED_SHOWS,
  featuredTours: MOCK_FEATURED_TOURS,
};

export const MOCK_TOURS: TourDetail[] = [
  {
    id: 'tour-sample-2026',
    slug: 'kora-pulse-sample-tour-2026',
    title: 'Kora Pulse — Sample Tour 2026',
    artistName: 'Kora Pulse',
    showsCount: 3,
    dateRangeLabel: '12–26 Dec 2026',
    imageUrl: '/placeholders/show-hero-placeholder.svg',
    description:
      'Sample multi-city acoustic and percussion tour showcasing how each city stop has its own venue, availability, and ticket link.',
    stops: [
      {
        citySlug: 'bamenda',
        cityName: 'Bamenda',
        showSlug: 'kora-pulse-night-1',
        venueName: 'Horizon Sample Hall',
        startsAtUtc: '2026-12-12T19:00:00.000Z',
        startingPriceXaf: 5000,
        availability: 'ON_SALE',
      },
      {
        citySlug: 'douala',
        cityName: 'Douala',
        showSlug: 'afro-soul-nights',
        venueName: 'Studio Sample Douala',
        startsAtUtc: '2026-12-19T20:00:00.000Z',
        startingPriceXaf: 10000,
        availability: 'SELLING_FAST',
      },
      {
        citySlug: 'yaounde',
        cityName: 'Yaoundé',
        showSlug: 'echo-quartet-night',
        venueName: 'Unity Sample Hall',
        startsAtUtc: '2026-12-26T19:30:00.000Z',
        startingPriceXaf: 7500,
        availability: 'SOLD_OUT',
      },
    ],
  },
];

export const MOCK_PROFILES: PublicProfile[] = [
  {
    slug: 'kora-pulse',
    name: 'Kora Pulse',
    kind: 'artist',
    verified: true,
    bio: 'Fictional sample acoustic and percussion collective used to demonstrate VENUO artist profiles.',
    upcomingShows: MOCK_FEATURED_SHOWS.slice(0, 2),
  },
  {
    slug: 'nkom-sound-collective',
    name: 'Nkom Sound Collective',
    kind: 'organizer',
    verified: true,
    bio: 'Fictional sample event organizer hosting live concerts and cultural nights in Bamenda.',
    upcomingShows: MOCK_FEATURED_SHOWS,
  },
];
