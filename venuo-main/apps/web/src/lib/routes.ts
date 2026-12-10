export const RESERVED_SLUGS = new Set([
  'en',
  'fr',
  'events',
  'tours',
  'shows',
  'artists',
  'organizers',
  'dashboard',
  'admin',
  'account',
  'checkout',
  'payment',
  'tickets',
  'api',
]);

export function isReservedSlug(slug: string): boolean {
  return RESERVED_SLUGS.has(slug.trim().toLowerCase());
}

/**
 * Centralized route builders so URL structure (Decision D8) can evolve
 * without breaking components.
 * Note: A city name never identifies a show on its own; city + showSlug are always paired.
 */
export const routes = {
  home: () => '/',
  events: () => '/events',
  cities: () => '/cities',
  tours: () => '/tours',
  tour: (slug: string) => `/tours/${encodeURIComponent(slug)}`,
  forOrganizers: () => '/for-organizers',
  cityShow: (citySlug: string, showSlug: string) =>
    `/shows/${encodeURIComponent(citySlug)}/${encodeURIComponent(showSlug)}`,
  artist: (slug: string) => {
    if (isReservedSlug(slug)) throw new Error(`Reserved slug cannot be used for artist: ${slug}`);
    return `/artists/${encodeURIComponent(slug)}`;
  },
  organizerProfile: (slug: string) => {
    if (isReservedSlug(slug)) {
      throw new Error(`Reserved slug cannot be used for organizer: ${slug}`);
    }
    return `/organizers/${encodeURIComponent(slug)}`;
  },
  checkout: (showId: string) => `/checkout/${encodeURIComponent(showId)}`,
  paymentStatus: (orderRef: string) => `/checkout/status/${encodeURIComponent(orderRef)}`,
  ticket: (ticketId: string) => `/tickets/${encodeURIComponent(ticketId)}`,
  account: () => '/account',
  accountOrders: () => '/account/orders',
  accountTickets: () => '/account/tickets',
  login: () => '/login',
  signup: () => '/signup',
  forgotPassword: () => '/forgot-password',
  verifyOtp: () => '/verify-otp',
  support: () => '/support',
  help: () => '/support',
  contact: () => '/support',
  terms: () => '/terms',
  privacy: () => '/privacy',
  refundPolicy: () => '/refund-policy',
  organizerDashboard: () => '/organizer',
  organizerOnboarding: () => '/organizer/onboarding',
  organizerCreateEvent: () => '/events/new',
  organizerInventory: (showId: string) => `/events/${encodeURIComponent(showId)}/inventory`,
  scanner: () => '/scanner',
  admin: () => '/admin',
} as const;
