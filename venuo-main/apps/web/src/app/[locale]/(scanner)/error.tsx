'use client';

import { RouteErrorFallback } from '@/components/venuo/route-error-fallback';

export default function ScannerError({ reset }: { reset: () => void }) {
  return <RouteErrorFallback reset={reset} />;
}
