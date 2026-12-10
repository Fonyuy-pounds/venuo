'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AlertTriangle, Home } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@venuo/ui';

interface PublicErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

/**
 * VENUO Public Error Fallback
 *
 * Design rules (Directive Section 15, 12, 4.1.2):
 * - Plain language: what happened, what to do, and a retry.
 * - No raw codes or stack traces shown to users.
 * - Never blames the user.
 * - Always includes an icon + text (never color alone).
 * - Provides a way out (Go home) in addition to retry.
 * - Logs the error for the team (console now, Sentry later).
 * - Fully translated.
 */
export default function PublicError({ error, reset }: PublicErrorProps) {
  const t = useTranslations('common');
  const pathname = usePathname();

  // Log the error for the team. In production, this would go to Sentry.
  useEffect(() => {
    console.error('[VENUO] Page error:', {
      message: error.message,
      digest: error.digest,
      pathname,
      timestamp: new Date().toISOString(),
    });
  }, [error, pathname]);

  const handleReset = () => {
    // Attempt to recover
    reset();
  };

  return (
    <div className="mx-auto flex min-h-[50vh] max-w-md flex-col items-center justify-center gap-6 px-4 py-16 text-center">
      {/* Icon — always present per Section 4.1.2 */}
      <div
        className="flex h-14 w-14 items-center justify-center rounded-full bg-destructive/10 text-destructive"
        aria-hidden="true"
      >
        <AlertTriangle className="h-7 w-7" strokeWidth={2} />
      </div>

      {/* Content */}
      <div className="space-y-2">
        <h2 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
          {t('errorTitle')}
        </h2>
        <p className="text-sm text-muted-foreground sm:text-base">
          {t('errorMessage')}
        </p>
      </div>

      {/* Actions */}
      <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
        <Button
          onClick={handleReset}
          size="lg"
          className="w-full sm:w-auto"
        >
          {t('retry')}
        </Button>
        <Link href="/" className="w-full sm:w-auto">
          <Button
            variant="outline"
            size="lg"
            className="w-full gap-2 sm:w-auto"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            {t('goHome')}
          </Button>
        </Link>
      </div>

      {/* Support hint */}
      <p className="text-xs text-muted-foreground">
        {t('errorSupportHint')}
      </p>
    </div>
  );
}