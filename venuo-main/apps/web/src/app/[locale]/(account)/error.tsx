'use client';

import { RouteErrorFallback } from '@/components/venuo/route-error-fallback';

export default function AccountError({ reset }: { reset: () => void }) {
  return <RouteErrorFallback reset={reset} />;
}
