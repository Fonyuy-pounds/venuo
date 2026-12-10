/**
 * API contract types aligned with docs/openapi/venuo-v1.yaml.
 * Replace/regenerate with `openapi-typescript` once the NestJS OpenAPI endpoint is live.
 */

export type PaymentStatus =
  | 'INITIATED'
  | 'PENDING'
  | 'SUCCESSFUL'
  | 'FAILED'
  | 'EXPIRED'
  | 'CANCELLED'
  | 'PARTIALLY_REFUNDED'
  | 'REFUNDED';

export type TicketStatus = 'VALID' | 'INVALID' | 'ALREADY_SCANNED' | 'EXPIRED' | 'CANCELLED';

export type UserRole =
  | 'CUSTOMER'
  | 'ORGANIZER_OWNER'
  | 'ORGANIZER_STAFF'
  | 'AGENT'
  | 'SCANNER_STAFF'
  | 'ADMIN_SUPPORT'
  | 'ADMIN_FINANCE'
  | 'ADMIN_MODERATION'
  | 'ADMIN_SUPER';

export interface TicketCategory {
  id: string;
  name: string;
  description?: string;
  priceXaf: number;
  availableQuantity: number;
  maxPerOrder: number;
}

export interface CityShow {
  id: string;
  citySlug: string;
  cityName: string;
  showSlug: string;
  title: string;
  artistName: string;
  organizerName?: string;
  venueName: string;
  startsAtUtc: string;
  doorsOpenUtc: string;
  timeZone?: string;
  description?: string;
  lineup?: string[];
  accessInfo?: string;
  ageAndEntryInfo?: string;
  refundPolicySummary?: string;
  heroImageUrl: string;
  ticketCategories: TicketCategory[];
}

export interface OrderInitiation {
  orderRef: string;
  status: PaymentStatus;
  totalXaf: number;
  serviceFeeXaf?: number;
  expiresAtUtc?: string;
  holdDurationSeconds?: number;
}

export interface PaymentStatusResponse {
  orderRef: string;
  status: PaymentStatus;
  updatedAtUtc: string;
  expiresAtUtc?: string;
  holdDurationSeconds?: number;
  ticketIds?: string[];
}

export interface Ticket {
  id: string;
  shortCode: string;
  orderRef: string;
  showId: string;
  citySlug?: string;
  showSlug?: string;
  showTitle: string;
  artistName: string;
  cityName: string;
  venueName: string;
  startsAtUtc: string;
  timeZone?: string;
  categoryName: string;
  holderName: string;
  pricePaidXaf: number;
  status: TicketStatus;
  scannedAtUtc?: string;
  scannedGate?: string;
  qrPayload: string;
}

export interface SessionUser {
  id: string;
  displayName: string;
  role: UserRole;
}

export interface ApiErrorPayload {
  code: string;
  message: string;
  fieldErrors?: Record<string, string[]>;
}

// ─── Home Discovery ────────────────────────────────────────────────────────────

export interface EventSummary {
  id: string;
  citySlug: string;
  cityName: string;
  showSlug: string;
  title: string;
  artistName: string;
  venueName: string;
  startsAtUtc: string;
  timeZone?: string;
  startingPriceXaf: number;
  heroImageUrl: string;
  soldOut: boolean;
}

export interface TourSummary {
  id: string;
  slug: string;
  title: string;
  artistName: string;
  showsCount: number;
  dateRangeLabel: string;
  imageUrl: string;
}

export interface HomeDiscoveryResponse {
  featuredShows: EventSummary[];
  featuredTours: TourSummary[];
}

export interface TourStop {
  citySlug: string;
  cityName: string;
  showSlug: string;
  venueName: string;
  startsAtUtc: string;
  timeZone?: string;
  startingPriceXaf: number;
  availability: 'ON_SALE' | 'SELLING_FAST' | 'SOLD_OUT';
}

export interface TourDetail extends TourSummary {
  description: string;
  stops: TourStop[];
}

export interface PublicProfile {
  slug: string;
  name: string;
  kind: 'artist' | 'organizer';
  verified: boolean;
  bio: string;
  upcomingShows: EventSummary[];
}
