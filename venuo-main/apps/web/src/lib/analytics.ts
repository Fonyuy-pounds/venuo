export type ProductEventName =
  | 'event_page_viewed'
  | 'ticket_selection_started'
  | 'checkout_started'
  | 'payment_pending'
  | 'purchase_confirmed'
  | 'ticket_retrieved'
  | 'tour_page_viewed'
  | 'city_show_link_shared';

type EventProperties = Record<string, string | number | boolean>;

let analyticsConsentGranted = false;

/**
 * Decision D7: Analytics remains off until legal confirms consent notice requirements.
 */
export function setAnalyticsConsent(granted: boolean): void {
  analyticsConsentGranted = granted;
}

export function trackProductEvent(name: ProductEventName, properties?: EventProperties): void {
  if (!analyticsConsentGranted) return;

  // Hook ready for approved privacy-compliant analytics provider.
  // Never log OTPs, payment credentials, or full ticket QR payloads.
  if (process.env.NODE_ENV === 'development') {
    console.info('[VENUO Analytics]', name, properties ?? {});
  }
}
