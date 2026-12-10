'use client';

import * as React from 'react';
import { cn } from '../lib/utils';
import { Progress } from './progress';

export interface HoldTimerProps {
  /** ISO timestamp from the server. The component never computes or guesses expiry itself (§6.4). */
  expiresAtUtc: string;
  /** The original hold duration in seconds, used only to scale the progress bar. */
  totalSeconds: number;
  label: string;
  expiredLabel: string;
  /** Called exactly once, the first time remaining time reaches zero. */
  onExpire?: () => void;
  /** Formats remaining seconds into display text (defaults to mm:ss). */
  formatRemaining?: (remainingSeconds: number) => string;
  className?: string;
}

function defaultFormat(remainingSeconds: number): string {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function computeRemainingSeconds(expiresAtUtc: string): number {
  const remainingMs = new Date(expiresAtUtc).getTime() - Date.now();
  return Math.max(0, Math.ceil(remainingMs / 1000));
}

/**
 * Recomputes remaining time from the authoritative expiresAtUtc timestamp on every
 * tick (never decrements a local counter), so missed or throttled ticks — including
 * a backgrounded tab — never cause drift. The visible mm:ss updates every second;
 * the aria-live region only announces at the one-minute mark and at expiry, per the
 * "announce sparingly" requirement.
 */
export function HoldTimer({
  expiresAtUtc,
  totalSeconds,
  label,
  expiredLabel,
  onExpire,
  formatRemaining = defaultFormat,
  className,
}: HoldTimerProps) {
  const [remaining, setRemaining] = React.useState(() => computeRemainingSeconds(expiresAtUtc));
  const hasExpiredFired = React.useRef(false);
  const lastAnnouncedRef = React.useRef<'initial' | 'underOneMinute' | 'expired'>('initial');
  const [announcement, setAnnouncement] = React.useState('');

  const tick = React.useCallback(() => {
    const next = computeRemainingSeconds(expiresAtUtc);
    setRemaining(next);

    if (next <= 0 && !hasExpiredFired.current) {
      hasExpiredFired.current = true;
      lastAnnouncedRef.current = 'expired';
      setAnnouncement(expiredLabel);
      onExpire?.();
    } else if (next <= 60 && next > 0 && lastAnnouncedRef.current === 'initial') {
      lastAnnouncedRef.current = 'underOneMinute';
      setAnnouncement(`${label}: ${formatRemaining(next)}`);
    }
  }, [expiresAtUtc, expiredLabel, label, formatRemaining, onExpire]);

  React.useEffect(() => {
    tick();
    const interval = setInterval(tick, 1000);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') tick();
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [tick]);

  const isExpired = remaining <= 0;

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <div className="flex items-center justify-between gap-3">
        <span className="font-sans text-sm text-muted-foreground">
          {isExpired ? expiredLabel : label}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            'font-sans text-base font-semibold tabular-nums',
            isExpired ? 'text-destructive' : 'text-foreground',
          )}
        >
          {isExpired ? expiredLabel : formatRemaining(remaining)}
        </span>
      </div>
      <Progress
        value={isExpired ? 0 : remaining}
        max={totalSeconds}
        tone={isExpired ? 'destructive' : remaining <= 60 ? 'warning' : 'primary'}
        aria-hidden="true"
      />
      <span role="status" aria-live="polite" className="sr-only">
        {announcement}
      </span>
    </div>
  );
}
