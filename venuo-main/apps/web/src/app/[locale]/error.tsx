'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { ErrorState } from '@/components/venuo/states';

export default function LocaleErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const tErrors = useTranslations('errors');
  const tCommon = useTranslations('common');

  useEffect(() => {
    console.error('[VENUO ErrorBoundary]', error.digest ?? error.message);
  }, [error]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <ErrorState
        title={tErrors('server')}
        description={tErrors('network')}
        retryLabel={tCommon('retry')}
        onRetry={reset}
      />
    </div>
  );
}
