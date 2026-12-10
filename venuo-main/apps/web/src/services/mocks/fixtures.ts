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

// ─── City Shows (Detailed Event Pages) ─────────────────────────────────────────

export const MOCK_CITY_SHOWS: CityShow[] = [
  {
    id: 'show-bamenda-001',
    citySlug: 'bamenda',
    cityName: 'Bamenda',
    showSlug: 'kora-pulse-night-1',
    title: 'Kora Pulse — Live in Bamenda',
    artistName: 'Kora Pulse',
    organizerName: 'Nkom Sound Collective',
    venueName: 'Horizon Event Hall',
    startsAtUtc: '2026-12-12T19:00:00.000Z',
    doorsOpenUtc: '2026-12-12T17:30:00.000Z',
    timeZone: 'Africa/Douala',
    description:
      'An unforgettable evening of acoustic kora, traditional percussion, and contemporary live music. Experience the fusion of Grassfields heritage and modern soundscapes.',
    lineup: ['Kora Pulse', 'Bantu Echoes', 'DJ Nkom'],
    accessInfo: '10 minutes from City Chemist roundabout. Ample secure parking available on site.',
    ageAndEntryInfo: 'All ages welcome. Doors close 45 minutes after the headliner set begins. Valid QR or short code required for entry.',
    refundPolicySummary:
      'Tickets are non-refundable unless the event is cancelled or rescheduled by the organizer.',
    heroImageUrl: '/placeholders/bamenda-concert-hero.png',
    ticketCategories: [
      {
        id: 'cat-std',
        name: 'Standard',
        description: 'General admission standing & gallery access',
        priceXaf: 5000,
        availableQuantity: 180,
        maxPerOrder: 6,
      },
      {
        id: 'cat-vip',
        name: 'VIP Lounge',
        description: 'Priority entry, dedicated bar & reserved front section',
        priceXaf: 15000,
        availableQuantity: 24,
        maxPerOrder: 4,
      },
      {
        id: 'cat-table',
        name: 'Table (4 Guests)',
        description: 'Dedicated table service with complimentary welcome drink',
        priceXaf: 75000,
        availableQuantity: 0,
        maxPerOrder: 2,
      },
    ],
  },
  {
    id: 'show-douala-001',
    citySlug: 'douala',
    cityName: 'Douala',
    showSlug: 'afro-soul-nights',
    title: 'Afro-Soul Nights feat. Soraia K.',
    artistName: 'Soraia K.',
    organizerName: 'Wouri Events',
    venueName: 'Le Biniou Lounge',
    startsAtUtc: '2026-12-19T20:00:00.000Z',
    doorsOpenUtc: '2026-12-19T19:00:00.000Z',
    timeZone: 'Africa/Douala',
    description:
      'A smooth, intimate night of Afro-soul and R&B. Soraia K. brings her critically acclaimed album to life with a full live band.',
    lineup: ['Soraia K.', 'The Douala Groove Collective'],
    accessInfo: 'Bonanjo district. Valet parking available.',
    ageAndEntryInfo: '18+ only. Valid government-issued ID required at the door.',
    refundPolicySummary: 'No refunds. Tickets are transferable.',
    heroImageUrl: '/placeholders/show-hero-placeholder.svg',
    ticketCategories: [
      {
        id: 'cat-general',
        name: 'General Admission',
        description: 'Standing room',
        priceXaf: 10000,
        availableQuantity: 300,
        maxPerOrder: 8,
      },
      {
        id: 'cat-premium',
        name: 'Premium Seating',
        description: 'Reserved table seating with bottle service option',
        priceXaf: 25000,
        availableQuantity: 50,
        maxPerOrder: 4,
      },
    ],
  },
  {
    id: 'show-yaounde-001',
    citySlug: 'yaounde',
    cityName: 'Yaoundé',
    showSlug: 'tech-innovate-2026',
    title: 'Tech Innovate Cameroon 2026',
    artistName: 'Various Speakers',
    organizerName: 'Silicon Mountain Hub',
    venueName: 'Palais des Congrès',
    startsAtUtc: '2026-12-26T09:00:00.000Z',
    doorsOpenUtc: '2026-12-26T08:00:00.000Z',
    timeZone: 'Africa/Douala',
    description:
      'The premier business and technology conference in Central Africa. Network with founders, investors, and developers shaping the future.',
    lineup: ['Keynote: The Future of Fintech', 'Panel: Scaling in Francophone Africa', 'Workshop: AI for Local Solutions'],
    accessInfo: 'Boulevard du 20 Mai. Shuttle buses available from major hotels.',
    ageAndEntryInfo: 'Professional event. Student discounts available with valid ID.',
    refundPolicySummary: 'Full refund available up to 7 days before the event.',
    heroImageUrl: '/placeholders/show-hero-placeholder.svg',
    ticketCategories: [
      {
        id: 'cat-student',
        name: 'Student Pass',
        description: 'Access to all main stage sessions',
        priceXaf: 15000,
        availableQuantity: 200,
        maxPerOrder: 2,
      },
      {
        id: 'cat-pro',
        name: 'Professional Pass',
        description: 'Main stage, workshops, and networking lounge access',
        priceXaf: 50000,
        availableQuantity: 500,
        maxPerOrder: 5,
      },
    ],
  },
  {
    id: 'show-buea-001',
    citySlug: 'buea',
    cityName: 'Buea',
    showSlug: 'mountain-comedy-fest',
    title: 'Mountain Comedy Fest',
    artistName: 'Laugh Track Cameroon',
    organizerName: 'Fako Entertainment',
    venueName: 'Molyko Community Hall',
    startsAtUtc: '2026-12-30T18:00:00.000Z',
    doorsOpenUtc: '2026-12-30T17:00:00.000Z',
    timeZone: 'Africa/Douala',
    description:
      'End the year with laughter! Featuring the best stand-up comedians from across the Anglophone and Francophone regions.',
    lineup: ['Comedian A', 'Comedian B', 'Comedian C'],
    accessInfo: 'Near University of Buea main gate. Street parking available.',
    ageAndEntryInfo: '16+ due to mature themes. No recording devices allowed.',
    refundPolicySummary: 'Tickets are non-refundable.',
    heroImageUrl: '/placeholders/show-hero-placeholder.svg',
    ticketCategories: [
      {
        id: 'cat-early',
        name: 'Early Bird',
        description: 'General admission',
        priceXaf: 3000,
        availableQuantity: 0,
        maxPerOrder: 4,
      },
      {
        id: 'cat-regular',
        name: 'Regular',
        description: 'General admission',
        priceXaf: 5000,
        availableQuantity: 400,
        maxPerOrder: 6,
      },
    ],
  },
];

// ─── Tickets & Payment Mocks ───────────────────────────────────────────────────

export const MOCK_TICKETS: Ticket[] = [
  {
    id: 'tkt-demo-001',
    shortCode: 'VNU-8492-VIP',
    orderRef: 'VNU-2026-849201',
    showId: 'show-bamenda-001',
    citySlug: 'bamenda',
    showSlug: 'kora-pulse-night-1',
    showTitle: 'Kora Pulse — Live in Bamenda',
    artistName: 'Kora Pulse',
    cityName: 'Bamenda',
    venueName: 'Horizon Event Hall',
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
    serviceFeeXaf: Math.round(totalXaf * 0.05), // Mock 5% fee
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
    title: 'Kora Pulse — Live in Bamenda',
    artistName: 'Kora Pulse',
    venueName: 'Horizon Event Hall',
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
    title: 'Afro-Soul Nights feat. Soraia K.',
    artistName: 'Soraia K.',
    venueName: 'Le Biniou Lounge',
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
    showSlug: 'tech-innovate-2026',
    title: 'Tech Innovate Cameroon 2026',
    artistName: 'Various Speakers',
    venueName: 'Palais des Congrès',
    startsAtUtc: '2026-12-26T09:00:00.000Z',
    timeZone: 'Africa/Douala',
    startingPriceXaf: 15000,
    heroImageUrl: '/placeholders/show-hero-placeholder.svg',
    soldOut: false,
  },
  {
    id: 'show-buea-001',
    citySlug: 'buea',
    cityName: 'Buea',
    showSlug: 'mountain-comedy-fest',
    title: 'Mountain Comedy Fest',
    artistName: 'Laugh Track Cameroon',
    venueName: 'Molyko Community Hall',
    startsAtUtc: '2026-12-30T18:00:00.000Z',
    timeZone: 'Africa/Douala',
    startingPriceXaf: 3000,
    heroImageUrl: '/placeholders/show-hero-placeholder.svg',
    soldOut: true, // Demonstrates sold-out state
  },
];

const MOCK_FEATURED_TOURS: TourSummary[] = [
  {
    id: 'tour-sample-2026',
    slug: 'kora-pulse-sample-tour-2026',
    title: 'Kora Pulse — Cameroon Tour 2026',
    artistName: 'Kora Pulse',
    showsCount: 3,
    dateRangeLabel: '12–26 Dec 2026',
    imageUrl: '/placeholders/show-hero-placeholder.svg',
  },
  {
    id: 'tour-comedy-2026',
    slug: 'laugh-track-cameroon-tour',
    title: 'Laugh Track Cameroon Tour',
    artistName: 'Laugh Track Cameroon',
    showsCount: 4,
    dateRangeLabel: '28 Dec 2026 – 05 Jan 2027',
    imageUrl: '/placeholders/show-hero-placeholder.svg',
  },
];

export const MOCK_HOME_DISCOVERY: HomeDiscoveryResponse = {
  featuredShows: MOCK_FEATURED_SHOWS,
  featuredTours: MOCK_FEATURED_TOURS,
};

// ─── Tour Details ──────────────────────────────────────────────────────────────

export const MOCK_TOURS: TourDetail[] = [
  {
    id: 'tour-sample-2026',
    slug: 'kora-pulse-sample-tour-2026',
    title: 'Kora Pulse — Cameroon Tour 2026',
    artistName: 'Kora Pulse',
    showsCount: 3,
    dateRangeLabel: '12–26 Dec 2026',
    imageUrl: '/placeholders/show-hero-placeholder.svg',
    description:
      'A multi-city acoustic and percussion tour showcasing the rich musical heritage of Cameroon. Each city stop features a unique venue, local opening acts, and exclusive merchandise.',
    stops: [
      {
        citySlug: 'bamenda',
        cityName: 'Bamenda',
        showSlug: 'kora-pulse-night-1',
        venueName: 'Horizon Event Hall',
        startsAtUtc: '2026-12-12T19:00:00.000Z',
        startingPriceXaf: 5000,
        availability: 'ON_SALE',
      },
      {
        citySlug: 'douala',
        cityName: 'Douala',
        showSlug: 'afro-soul-nights',
        venueName: 'Le Biniou Lounge',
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
  {
    id: 'tour-comedy-2026',
    slug: 'laugh-track-cameroon-tour',
    title: 'Laugh Track Cameroon Tour',
    artistName: 'Laugh Track Cameroon',
    showsCount: 4,
    dateRangeLabel: '28 Dec 2026 – 05 Jan 2027',
    imageUrl: '/placeholders/show-hero-placeholder.svg',
    description:
      'The funniest voices in the country are hitting the road. Get ready for a night of non-stop laughter, local flavor, and unforgettable punchlines.',
    stops: [
      {
        citySlug: 'buea',
        cityName: 'Buea',
        showSlug: 'mountain-comedy-fest',
        venueName: 'Molyko Community Hall',
        startsAtUtc: '2026-12-30T18:00:00.000Z',
        startingPriceXaf: 5000,
        availability: 'ON_SALE',
      },
      {
        citySlug: 'bamenda',
        cityName: 'Bamenda',
        showSlug: 'bamenda-comedy-night',
        venueName: 'City Mall Arena',
        startsAtUtc: '2027-01-02T19:00:00.000Z',
        startingPriceXaf: 5000,
        availability: 'ON_SALE',
      },
    ],
  },
];

// ─── Public Profiles (Artists & Organizers) ────────────────────────────────────

export const MOCK_PROFILES: PublicProfile[] = [
  {
    slug: 'kora-pulse',
    name: 'Kora Pulse',
    kind: 'artist',
    verified: true,
    bio: 'An acclaimed acoustic and percussion collective blending traditional Grassfields instruments with modern soundscapes. Based in Bamenda, performing across Africa.',
    upcomingShows: MOCK_FEATURED_SHOWS.filter((s) => s.artistName === 'Kora Pulse'),
  },
  {
    slug: 'soraia-k',
    name: 'Soraia K.',
    kind: 'artist',
    verified: true,
    bio: 'Douala-born Afro-soul and R&B sensation. Her critically acclaimed debut album has topped local charts and earned her a dedicated fanbase across Central Africa.',
    upcomingShows: MOCK_FEATURED_SHOWS.filter((s) => s.artistName === 'Soraia K.'),
  },
  {
    slug: 'nkom-sound-collective',
    name: 'Nkom Sound Collective',
    kind: 'organizer',
    verified: true,
    bio: 'A premier event production company hosting live concerts, cultural nights, and artistic showcases in Bamenda and the North West Region.',
    upcomingShows: MOCK_FEATURED_SHOWS.filter((s) => s.organizerName === 'Nkom Sound Collective'),
  },
  {
    slug: 'silicon-mountain-hub',
    name: 'Silicon Mountain Hub',
    kind: 'organizer',
    verified: true,
    bio: 'The leading technology and innovation community in Cameroon, dedicated to connecting founders, developers, and investors to build the future of African tech.',
    upcomingShows: MOCK_FEATURED_SHOWS.filter((s) => s.organizerName === 'Silicon Mountain Hub'),
  },
];