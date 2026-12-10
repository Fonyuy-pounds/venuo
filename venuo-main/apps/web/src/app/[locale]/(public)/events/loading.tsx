import { Skeleton } from '@venuo/ui';

export default function EventsLoading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="aspect-[4/5] w-full rounded-[var(--radius-card)]" />
        <Skeleton className="aspect-[4/5] w-full rounded-[var(--radius-card)]" />
        <Skeleton className="aspect-[4/5] w-full rounded-[var(--radius-card)]" />
      </div>
    </div>
  );
}
