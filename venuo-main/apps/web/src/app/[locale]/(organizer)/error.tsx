'use client';

import { RouteErrorFallback } from '@/components/venuo/route-error-fallback';

export default function OrganizerError({ reset }: { reset: () => void }) {
  return <RouteErrorFallback reset={reset} />;
}
