import Link from 'next/link';
import { Button } from '@venuo/ui';
import { ErrorState } from '@/components/venuo/states';

export default function LocaleNotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-4 px-4 py-12">
      <ErrorState
        title="Page not found"
        description="The page you requested does not exist or may have been moved."
      />
      <Button asChild variant="secondary">
        <Link href="/">Back to home</Link>
      </Button>
    </div>
  );
}
