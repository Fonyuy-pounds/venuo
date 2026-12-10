import Link from 'next/link';
import { Button } from '@venuo/ui';
import { ErrorState } from '@/components/venuo/states';

export default async function OfflinePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-12">
      <ErrorState
        title="You are offline"
        description="Check your internet connection and try again."
      />
      <Button asChild variant="secondary">
        <Link href={`/${locale}`}>Try again</Link>
      </Button>
    </div>
  );
}
