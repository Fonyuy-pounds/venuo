import Link from 'next/link';
import { Card, CardContent, Button } from '@venuo/ui';
import { Body, Caption, Heading } from '@/components/venuo/typography';

export default async function SupportPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ orderRef?: string }>;
}) {
  const { locale } = await params;
  const { orderRef } = await searchParams;

  return (
    <Card className="mx-auto max-w-lg">
      <CardContent className="flex flex-col gap-4 pt-6">
        <Heading as="h1">Support & Order Help</Heading>
        <Body muted>
          Need help with a payment, missing ticket, or refund request? Share your order reference
          and our support team will assist you.
        </Body>
        {orderRef && (
          <div className="rounded-[var(--radius-control)] border border-border bg-muted/50 p-3">
            <Caption>Order reference</Caption>
            <p className="font-mono text-sm font-semibold tabular-nums text-foreground">{orderRef}</p>
          </div>
        )}
        <div className="flex flex-col gap-1 text-sm text-foreground">
          <p className="font-semibold">Contact channels (placeholder pending PO confirmation)</p>
          <Caption>Email: support@venuo.cm · Hours: 08:00–20:00 WAT</Caption>
        </div>
        <Button asChild variant="secondary" className="w-fit">
          <Link href={`/${locale}`}>Back to events</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
