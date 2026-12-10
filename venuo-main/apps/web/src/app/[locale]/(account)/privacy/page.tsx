import Link from 'next/link';
import { Button, Card, CardContent } from '@venuo/ui';
import { Body, Caption, Heading } from '@/components/venuo/typography';

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return (
    <Card className="mx-auto max-w-2xl">
      <CardContent className="flex flex-col gap-4 pt-6">
        <Heading as="h1">Privacy Policy</Heading>
        <Caption>Draft placeholder — awaiting final legal text from Product Owner.</Caption>
        <Body muted>
          We collect only the contact details needed to issue tickets, send order updates, and verify
          entry at venue gates.
        </Body>
        <Button asChild variant="secondary" className="w-fit">
          <Link href={`/${locale}`}>Back to home</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
