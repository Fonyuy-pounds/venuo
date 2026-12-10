import { Skeleton } from '@venuo/ui';

export default function AccountLoading() {
  return (
    <div className="mx-auto flex max-w-md flex-col gap-4 py-4">
      <Skeleton className="h-80 w-full rounded-[var(--radius-card)]" />
    </div>
  );
}
