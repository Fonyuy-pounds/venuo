'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { apiClient } from '@/services/api-client';
import type { PaymentStatusResponse } from '@/types/api';

const TERMINAL_STATUSES = new Set([
  'SUCCESSFUL',
  'FAILED',
  'EXPIRED',
  'CANCELLED',
  'PARTIALLY_REFUNDED',
  'REFUNDED',
]);

export interface UsePaymentStatusOptions {
  orderRef: string;
  intervalMs?: number;
  maxAttempts?: number;
}

export function usePaymentStatus({
  orderRef,
  intervalMs = 3000,
  maxAttempts = 40,
}: UsePaymentStatusOptions) {
  const [data, setData] = useState<PaymentStatusResponse | null>(null);
  const [error, setError] = useState<unknown>(null);
  const [timedOut, setTimedOut] = useState(false);
  const attemptsRef = useRef(0);

  const fetchStatus = useCallback(async () => {
    try {
      const result = await apiClient.getPaymentStatus(orderRef);
      setData(result);
      setError(null);
      return result;
    } catch (err) {
      setError(err);
      return null;
    }
  }, [orderRef]);

  useEffect(() => {
    let active = true;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const poll = async () => {
      if (!active) return;
      attemptsRef.current += 1;
      const result = await fetchStatus();

      if (!active) return;
      if (result && TERMINAL_STATUSES.has(result.status)) return;

      if (attemptsRef.current >= maxAttempts) {
        setTimedOut(true);
        return;
      }

      timer = setTimeout(poll, intervalMs);
    };

    void poll();

    return () => {
      active = false;
      if (timer) clearTimeout(timer);
    };
  }, [fetchStatus, intervalMs, maxAttempts]);

  return { data, error, timedOut, refetch: fetchStatus };
}
