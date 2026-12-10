import { Skeleton } from '@venuo/ui';

export default function AdminLoading() {
  return (
    <div className="mx-auto max-w-lg py-6">
      <Skeleton className="h-48 w-full rounded-[var(--radius-card)]" />
    </div>
  );
}
