import { Skeleton } from '@venuo/ui';

export default function ScannerLoading() {
  return (
    <div className="flex flex-col gap-4">
      <Skeleton className="h-12 w-full rounded-[var(--radius-control)]" />
      <Skeleton className="h-12 w-full rounded-[var(--radius-control)]" />
      <Skeleton className="h-12 w-full rounded-[var(--radius-control)]" />
    </div>
  );
}
