import Link from 'next/link';
import { Alert, Badge, Button, Card, CardContent } from '@venuo/ui';
import { Body, Heading } from './typography';

export function StubNoticeCard({
  title,
  description,
  statusLabel = 'Stub — Backend Pending',
  backHref,
  backLabel = 'Back to home',
}: {
  title: string;
  description: string;
  statusLabel?: string;
  backHref: string;
  backLabel?: string;
}) {
  return (
    <Card className="mx-auto max-w-lg">
      <CardContent className="flex flex-col gap-4 pt-6">
        <div className="flex items-center justify-between gap-3">
          <Heading as="h1">{title}</Heading>
          <Badge variant="outline">{statusLabel}</Badge>
        </div>
        <Body muted>{description}</Body>
        <Alert
          variant="info"
          description="This screen is a structural stub awaiting backend authentication and API endpoints."
        />
        <Button asChild variant="secondary" className="w-fit">
          <Link href={backHref}>{backLabel}</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
