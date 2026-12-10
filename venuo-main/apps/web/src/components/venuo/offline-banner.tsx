'use client';

import { useEffect, useState, useCallback } from 'react';
import { WifiOff } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@venuo/ui';

/**
 * VENUO Offline Banner
 *
 * Design rules (Directive Section 15, 4.1.2, 12):
 * - Quiet, non-intrusive, always visible when offline.
 * - Uses neutral Stone/Ivory treatment — NOT the amber warning color.
 *   Amber is reserved for payment-pending, already-scanned, refund-processing.
 *   Offline is a connectivity status, not a payment status.
 * - Offers a manual "Retry" action for users on flaky networks.
 * - Respects prefers-reduced-motion.
 * - Translated via i18n.
 * - aria-live="polite" with aria-atomic="true" for screen readers.
 */
export function OfflineBanner() {
  const t = useTranslations('common');
  const [offline, setOffline] = useState(false);
  const [justReconnected, setJustReconnected] = useState(false);

  useEffect(() => {
    setOffline(!navigator.onLine);

    const goOnline = () => {
      setOffline(false);
      // Brief "back online" flash so the user notices the recovery
      setJustReconnected(true);
      const timeout = setTimeout(() => setJustReconnected(false), 2000);
      return () => clearTimeout(timeout);
    };

    const goOffline = () => {
      setOffline(true);
      setJustReconnected(false);
    };

    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  const handleRetry = useCallback(() => {
    // Force a re-check. If still offline, the banner stays.
    // If online, the 'online' event will fire and hide the banner.
    if (navigator.onLine) {
      setOffline(false);
    }
  }, []);

  if (!offline && !justReconnected) return null;

  const message = justReconnected
    ? t('backOnline')
    : t('offlineBanner');

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className={cn(
        'flex items-center justify-center gap-2 border-b px-4 py-2 text-xs font-medium transition-colors duration-300',
        justReconnected
          ? 'border-success/30 bg-success/10 text-success'
          : 'border-border bg-muted text-muted-foreground',
      )}
    >
      {justReconnected ? (
        <span
          className="flex h-3.5 w-3.5 items-center justify-center"
          aria-hidden="true"
        >
          {/* Simple checkmark for "back online" — no extra icon import needed */}
          <svg
            viewBox="0 0 16 16"
            fill="none"
            className="h-3.5 w-3.5"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 8.5 6.5 12 13 4" />
          </svg>
        </span>
      ) : (
        <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{message}</span>
      {!justReconnected && (
        <button
          onClick={handleRetry}
          className="ml-1 underline decoration-dotted underline-offset-2 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
        >
          {t('retryConnection')}
        </button>
      )}
    </div>
  );
}