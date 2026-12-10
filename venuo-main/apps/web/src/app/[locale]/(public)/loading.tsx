import { Skeleton } from '@venuo/ui';

export default function PublicLoading() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pb-16 pt-4 sm:px-6">
      <Skeleton className="aspect-video w-full rounded-[var(--radius-card)]" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="aspect-[4/5] w-full rounded-[var(--radius-card)]" />
        <Skeleton className="aspect-[4/5] w-full rounded-[var(--radius-card)]" />
        <Skeleton className="aspect-[4/5] w-full rounded-[var(--radius-card)]" />
      </div>
    </div>
  );
}
