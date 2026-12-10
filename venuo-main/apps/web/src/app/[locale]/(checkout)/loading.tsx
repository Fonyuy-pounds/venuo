import { Skeleton } from '@venuo/ui';

export default function CheckoutLoading() {
  return (
    <div className="flex flex-col gap-6">
      <Skeleton className="h-10 w-full rounded-[var(--radius-control)]" />
      <Skeleton className="h-64 w-full rounded-[var(--radius-card)]" />
    </div>
  );
}
