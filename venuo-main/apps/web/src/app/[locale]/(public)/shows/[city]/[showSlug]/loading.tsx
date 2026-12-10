import { Skeleton } from '@venuo/ui';

export default function CityShowLoading() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-6 sm:px-6 sm:py-10">
      <Skeleton className="aspect-video w-full rounded-[var(--radius-card)]" />
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-24 w-full" />
        </div>
        <div className="lg:col-span-7">
          <Skeleton className="h-72 w-full rounded-[var(--radius-card)]" />
        </div>
      </div>
    </div>
  );
}
