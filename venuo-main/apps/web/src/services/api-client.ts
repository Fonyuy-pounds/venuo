import { buildApiErrorFromResponse, VenuoApiError } from './errors';
import {
  mockAdvancePaymentStatus,
  mockCreateOrder,
  MOCK_CITY_SHOWS,
  MOCK_HOME_DISCOVERY,
  MOCK_PAYMENT_STATUSES,
  MOCK_PROFILES,
  MOCK_TICKETS,
  MOCK_TOURS,
} from './mocks/fixtures';
import type {
  ApiErrorPayload,
  CityShow,
  EventSummary,
  HomeDiscoveryResponse,
  OrderInitiation,
  PaymentStatusResponse,
  PublicProfile,
  Ticket,
  TourDetail,
} from '@/types/api';

export interface CreateOrderItem {
  categoryId: string;
  quantity: number;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? '/api/v1';
const USE_MOCKS = process.env.NEXT_PUBLIC_ENABLE_MSW !== 'false';

interface RequestOptions extends Omit<RequestInit, 'body'> {
  body?: unknown;
  idempotencyKey?: string;
  csrfToken?: string;
  timeoutMs?: number;
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, idempotencyKey, csrfToken, timeoutMs = 12_000, headers, ...rest } = options;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  const requestHeaders = new Headers(headers);
  requestHeaders.set('Accept', 'application/json');
  if (body !== undefined) {
    requestHeaders.set('Content-Type', 'application/json');
  }
  if (idempotencyKey) {
    requestHeaders.set('Idempotency-Key', idempotencyKey);
  }
  if (csrfToken) {
    requestHeaders.set('X-CSRF-Token', csrfToken);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...rest,
      headers: requestHeaders,
      credentials: 'include',
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    if (!response.ok) {
      let payload: Partial<ApiErrorPayload> | undefined;
      try {
        payload = (await response.json()) as Partial<ApiErrorPayload>;
      } catch {
        payload = undefined;
      }
      throw buildApiErrorFromResponse(response.status, payload);
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof VenuoApiError) {
      throw error;
    }
    throw new VenuoApiError({
      kind: 'NETWORK',
      message: error instanceof Error ? error.message : 'Network request failed',
    });
  } finally {
    clearTimeout(timeout);
  }
}

export const apiClient = {
  async getCityShow(citySlug: string, showSlug: string): Promise<CityShow> {
    if (USE_MOCKS) {
      const match = MOCK_CITY_SHOWS.find(
        (show) => show.citySlug === citySlug && show.showSlug === showSlug,
      );
      if (!match) {
        throw buildApiErrorFromResponse(404, { code: 'SHOW_NOT_FOUND', message: 'Show not found' });
      }
      return match;
    }
    return request<CityShow>(
      `/shows/${encodeURIComponent(citySlug)}/${encodeURIComponent(showSlug)}`,
    );
  },

  async getTicket(ticketId: string): Promise<Ticket> {
    if (USE_MOCKS) {
      const match = MOCK_TICKETS.find((ticket) => ticket.id === ticketId);
      if (!match) {
        throw buildApiErrorFromResponse(404, {
          code: 'TICKET_NOT_FOUND',
          message: 'Ticket not found',
        });
      }
      return match;
    }
    return request<Ticket>(`/tickets/${encodeURIComponent(ticketId)}`);
  },

  async getHomeDiscovery(): Promise<HomeDiscoveryResponse> {
    if (USE_MOCKS) {
      return MOCK_HOME_DISCOVERY;
    }
    return request<HomeDiscoveryResponse>('/home/discovery');
  },

  async getEvents(): Promise<EventSummary[]> {
    if (USE_MOCKS) {
      return MOCK_HOME_DISCOVERY.featuredShows;
    }
    return request<EventSummary[]>('/events');
  },

  async getTours(): Promise<TourDetail[]> {
    if (USE_MOCKS) {
      return MOCK_TOURS;
    }
    return request<TourDetail[]>('/tours');
  },

  async getTourBySlug(slug: string): Promise<TourDetail> {
    if (USE_MOCKS) {
      const match = MOCK_TOURS.find((t) => t.slug === slug);
      if (!match) {
        throw buildApiErrorFromResponse(404, { code: 'TOUR_NOT_FOUND', message: 'Tour not found' });
      }
      return match;
    }
    return request<TourDetail>(`/tours/${encodeURIComponent(slug)}`);
  },

  async getProfile(kind: 'artist' | 'organizer', slug: string): Promise<PublicProfile> {
    if (USE_MOCKS) {
      const match = MOCK_PROFILES.find((p) => p.kind === kind && p.slug === slug);
      if (!match) {
        throw buildApiErrorFromResponse(404, {
          code: 'PROFILE_NOT_FOUND',
          message: 'Profile not found',
        });
      }
      return match;
    }
    return request<PublicProfile>(`/${kind}s/${encodeURIComponent(slug)}`);
  },

  async getMyTickets(): Promise<Ticket[]> {
    if (USE_MOCKS) {
      return MOCK_TICKETS;
    }
    return request<Ticket[]>('/account/tickets');
  },

  async getCityShowById(showId: string): Promise<CityShow> {
    if (USE_MOCKS) {
      const match = MOCK_CITY_SHOWS.find((show) => show.id === showId);
      if (!match) {
        throw buildApiErrorFromResponse(404, { code: 'SHOW_NOT_FOUND', message: 'Show not found' });
      }
      return match;
    }
    return request<CityShow>(`/shows/by-id/${encodeURIComponent(showId)}`);
  },

  async createOrder(
    showId: string,
    items: CreateOrderItem[],
    totalXaf: number,
    idempotencyKey: string,
  ): Promise<OrderInitiation> {
    if (USE_MOCKS) {
      return mockCreateOrder(totalXaf);
    }
    return request<OrderInitiation>('/checkout/orders', {
      method: 'POST',
      body: { showId, items, totalXaf },
      idempotencyKey,
    });
  },

  async getPaymentStatus(orderRef: string): Promise<PaymentStatusResponse> {
    if (USE_MOCKS) {
      const match = mockAdvancePaymentStatus(orderRef) ?? MOCK_PAYMENT_STATUSES[orderRef];
      if (!match) {
        throw buildApiErrorFromResponse(404, {
          code: 'ORDER_NOT_FOUND',
          message: 'Order not found',
        });
      }
      return match;
    }
    return request<PaymentStatusResponse>(`/payments/${encodeURIComponent(orderRef)}/status`);
  },
};
