import { Card, CardContent, CardHeader } from '@venuo/ui';
import { ShareBar } from './share-bar';
import { StatusBadge } from './status-badge';
import { ToghuTicketEdge } from './toghu';
import { Body, Caption, Heading, Price } from './typography';
import { formatDoualaDate, formatXAF } from '@/lib/format';
import { generateQrMatrix } from '@/lib/qr';
import type { AppLocale } from '@/i18n/routing';
import type { Ticket, TicketStatus } from '@/types/api';

const STATUS_LABEL_KEY: Record<TicketStatus, string> = {
  VALID: 'Valid',
  INVALID: 'Invalid',
  ALREADY_SCANNED: 'Already Scanned',
  EXPIRED: 'Expired',
  CANCELLED: 'Cancelled',
};

export function TicketCard({
  ticket,
  locale,
  statusLabel,
  orderRefLabel,
  shortCodeLabel = 'Ticket code',
  showAtGateLabel,
  shareEventUrl,
  shareEventLabel,
  shareCopiedLabel,
}: {
  ticket: Ticket;
  locale: AppLocale;
  statusLabel?: string;
  orderRefLabel: string;
  shortCodeLabel?: string;
  showAtGateLabel: string;
  shareEventUrl?: string;
  shareEventLabel?: string;
  shareCopiedLabel?: string;
}) {
  const matrix = generateQrMatrix(ticket.qrPayload);
  const moduleCount = matrix.length;
  const quietZone = 2;
  const viewBoxSize = moduleCount + quietZone * 2;

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-start justify-between gap-4 pb-3">
        <div>
          <Caption>{ticket.cityName}</Caption>
          <Heading as="h2" className="mt-1">
            {ticket.showTitle}
          </Heading>
          <Body muted className="mt-1 text-sm">
            {ticket.venueName} · {formatDoualaDate(ticket.startsAtUtc, locale, undefined, ticket.timeZone)}
          </Body>
        </div>
        <StatusBadge
          status={ticket.status}
          label={statusLabel ?? STATUS_LABEL_KEY[ticket.status]}
        />
      </CardHeader>

      <ToghuTicketEdge />

      <CardContent className="flex flex-col items-center gap-4 pt-4">
        {/* Rule: QR codes are ALWAYS black on white in every theme; never render the signed qrPayload as text */}
        <div
          aria-label={`QR code for ticket ${ticket.shortCode}`}
          className="flex flex-col items-center justify-center rounded-[var(--radius-card)] border border-border bg-qr-background p-5 text-qr-foreground"
        >
          <svg
            viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
            className="h-44 w-44"
            role="img"
            aria-label={`QR code ${ticket.shortCode}`}
            shapeRendering="crispEdges"
          >
            <rect width={viewBoxSize} height={viewBoxSize} fill="currentColor" className="text-qr-background" />
            {matrix.map((row, r) =>
              row.map((dark, c) =>
                dark ? (
                  <rect
                    key={`${r}-${c}`}
                    x={c + quietZone}
                    y={r + quietZone}
                    width={1}
                    height={1}
                    fill="currentColor"
                    className="text-qr-foreground"
                  />
                ) : null,
              ),
            )}
          </svg>
          <div className="mt-3 text-center">
            <span className="block text-[11px] uppercase tracking-wider text-muted-foreground">
              {shortCodeLabel}
            </span>
            <span className="font-mono text-sm font-bold tracking-wider text-qr-foreground tabular-nums">
              {ticket.shortCode}
            </span>
          </div>
        </div>

        <Caption className="text-center">{showAtGateLabel}</Caption>

        <div className="grid w-full grid-cols-2 gap-3 border-t border-border pt-4 text-sm">
          <div>
            <Caption>Category</Caption>
            <p className="font-display font-semibold">{ticket.categoryName}</p>
          </div>
          <div className="text-right">
            <Caption>Price</Caption>
            <div>
              <Price className="text-base">{formatXAF(ticket.pricePaidXaf, locale)}</Price>
            </div>
          </div>
          <div>
            <Caption>Holder</Caption>
            <p className="font-medium">{ticket.holderName}</p>
          </div>
          <div className="text-right">
            <Caption>{orderRefLabel}</Caption>
            <p className="font-mono text-xs font-semibold tabular-nums">{ticket.orderRef}</p>
          </div>
        </div>

        {shareEventUrl && (
          <div className="flex w-full flex-col items-center gap-2 border-t border-border pt-4">
            {shareEventLabel && <Caption>{shareEventLabel}</Caption>}
            <ShareBar
              url={shareEventUrl}
              title={ticket.showTitle}
              copyLabel={shareEventLabel ?? 'Share event'}
              copiedLabel={shareCopiedLabel ?? 'Link copied'}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
