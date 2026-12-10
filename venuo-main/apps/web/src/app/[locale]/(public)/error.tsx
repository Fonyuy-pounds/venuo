'use client';

import { Button } from '@venuo/ui';
import { ErrorState } from '@/components/venuo/states';

export default function PublicError({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 px-4 py-12">
      <ErrorState
        title="Unable to load this page"
        description="Something went wrong while loading this view. Please try again."
      />
      <Button variant="secondary" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
