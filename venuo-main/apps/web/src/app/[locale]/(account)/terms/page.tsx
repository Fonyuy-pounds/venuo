import Link from 'next/link';
import { Button, Card, CardContent } from '@venuo/ui';
import { Body, Caption, Heading } from '@/components/venuo/typography';

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <Card className="mx-auto max-w-2xl">
      <CardContent className="flex flex-col gap-4 pt-6">
        <Heading as="h1">Terms of Service</Heading>
        <Caption>Draft placeholder — awaiting final legal text from Product Owner.</Caption>
        <Body muted>
          VENUO provides event discovery and ticket issuance for live events. All ticket sales are
          subject to the organizer&apos;s published event rules and cancellation policy.
        </Body>
        <Button asChild variant="secondary" className="w-fit">
          <Link href={`/${locale}`}>Back to home</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
