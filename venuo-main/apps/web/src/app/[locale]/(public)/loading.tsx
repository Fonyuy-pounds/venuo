import { Skeleton } from '@venuo/ui';

export default function PublicLoading() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-16 pt-6 sm:px-6 sm:gap-10">
      {/* Hero Skeleton */}
      <Skeleton className="aspect-[4/5] w-full rounded-[var(--radius-card)] sm:aspect-[16/10]" />

      {/* Divider */}
      <div className="h-3 w-full" />

      {/* Search & Filter Skeleton */}
      <div className="flex flex-col gap-6">
        <div className="flex gap-2">
          <Skeleton className="h-11 flex-1 rounded-[var(--radius-control)]" />
          <Skeleton className="h-11 w-24 rounded-[var(--radius-control)]" />
        </div>
        <div className="flex gap-2 overflow-hidden">
          <Skeleton className="h-11 w-24 shrink-0 rounded-full" />
          <Skeleton className="h-11 w-24 shrink-0 rounded-full" />
          <Skeleton className="h-11 w-24 shrink-0 rounded-full" />
          <Skeleton className="h-11 w-24 shrink-0 rounded-full" />
        </div>
      </div>

      {/* Grid Skeleton */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="aspect-[4/5] w-full rounded-[var(--radius-card)]" />
        <Skeleton className="aspect-[4/5] w-full rounded-[var(--radius-card)]" />
        <Skeleton className="aspect-[4/5] w-full rounded-[var(--radius-card)]" />
      </div>
    </div>
  );
}