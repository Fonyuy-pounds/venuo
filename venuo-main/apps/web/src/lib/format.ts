import type { AppLocale } from '@/i18n/routing';

const DOUALA_TIME_ZONE = 'Africa/Douala';

/**
 * Formats an integer XAF amount using Intl.NumberFormat.
 * Never uses floats or manual string concatenation.
 * - en: "5,000 XAF"
 * - fr: "5 000 FCFA"
 */
export function formatXAF(amountInteger: number, locale: AppLocale): string {
  if (!Number.isInteger(amountInteger)) {
    throw new Error(`XAF amounts must be integers. Received: ${amountInteger}`);
  }

  const intlLocale = locale === 'fr' ? 'fr-CM' : 'en-CM';
  const formattedNumber = new Intl.NumberFormat(intlLocale, {
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(amountInteger);

  return locale === 'fr' ? `${formattedNumber} FCFA` : `${formattedNumber} XAF`;
}

/**
 * Formats a UTC ISO timestamp in the event's time zone, falling back to Africa/Douala.
 */
export function formatDoualaDate(
  utcIso: string,
  locale: AppLocale,
  options: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  },
  timeZone: string = DOUALA_TIME_ZONE,
): string {
  const date = new Date(utcIso);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid UTC ISO date string: ${utcIso}`);
  }

  const intlLocale = locale === 'fr' ? 'fr-CM' : 'en-CM';
  return new Intl.DateTimeFormat(intlLocale, {
    ...options,
    timeZone: timeZone || DOUALA_TIME_ZONE,
  }).format(date);
}

/**
 * Normalizes a Cameroon phone number input to E.164 (+237XXXXXXXXX) if valid, or null.
 * Cameroon mobile numbers are 9 digits starting with 6 (or 2 for landlines).
 */
export function normalizeCameroonPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  const localDigits = digits.startsWith('237') ? digits.slice(3) : digits;

  if (!/^[26]\d{8}$/.test(localDigits)) {
    return null;
  }

  return `+237${localDigits}`;
}

export function isValidCameroonPhone(raw: string): boolean {
  return normalizeCameroonPhone(raw) !== null;
}
