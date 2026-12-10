import { useEffect, useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CONTRAST_PAIRINGS,
  contrastRatio,
  FormField,
  Input,
} from '@venuo/ui';
import { ArtistCard, EventCard, OrganizerStatCard, TourCard } from '@/components/venuo/cards';
import { LocaleSwitcher } from '@/components/venuo/locale-switcher';
import { PaymentStatusScreen } from '@/components/venuo/payment-status-screen';
import { PhoneInput } from '@/components/venuo/phone-input';
import { ScannerResultScreen } from '@/components/venuo/scanner-result-screen';
import { StatusBadge } from '@/components/venuo/status-badge';
import { TicketCard } from '@/components/venuo/ticket-card';
import { Body, Caption, Display, Heading, Price } from '@/components/venuo/typography';
import { resolveCssVar } from '@/lib/resolve-css-var';
import { MOCK_TICKETS } from '@/services/mocks/fixtures';

const meta: Meta = {
  title: 'Foundations/Color System Preview',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Directive §4.1.8 gate: this preview must be reviewed and approved before any full-page implementation continues. Switch the Theme/Locale toolbar above to check both themes and both languages.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const BRAND_SWATCHES = [
  { name: 'Ndop Indigo', token: 'background', hexFallback: '#17203F', role: 'Primary brand — dark surfaces, navigation (not light-theme body text)' },
  { name: 'Raffia Ivory', token: 'background', hexFallback: '#F7F1E5', role: 'Warm background' },
  { name: 'Laterite Red', token: 'primary', hexFallback: '#C8452D', role: 'Primary action — max 1 filled Laterite button per screen' },
  { name: 'Gold Thread', token: 'accent', hexFallback: '#E8A93A', role: 'Highlights & badges only — never a button, never a warning' },
  { name: 'Forest Green', token: 'success', hexFallback: '#1E7A4F', role: 'Trust only — verified, valid, successful' },
  { name: 'Stone', token: 'muted-foreground', hexFallback: '#5B564E', role: 'Secondary text' },
  { name: 'White', token: 'surface', hexFallback: '#FFFFFF', role: 'Cards and forms' },
  { name: 'Deep Charcoal', token: 'foreground', hexFallback: '#171717', role: 'Body text & headings on light surfaces' },
] as const;

const SEMANTIC_SWATCHES = [
  { name: 'Success', fg: 'success-foreground', bg: 'success' },
  { name: 'Warning', fg: 'warning-foreground', bg: 'warning' },
  { name: 'Destructive', fg: 'destructive-foreground', bg: 'destructive' },
  { name: 'Info', fg: 'info-foreground', bg: 'info' },
] as const;

function Swatch({ label, bgClassName, textClassName, caption }: { label: string; bgClassName: string; textClassName: string; caption: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className={`flex h-20 items-center justify-center rounded-[var(--radius-card)] border border-border ${bgClassName} ${textClassName} font-sans text-sm font-semibold`}>
        {label}
      </div>
      <Caption>{caption}</Caption>
    </div>
  );
}

export const Palette: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div>
        <Heading as="h3">Brand palette (§4.1.1)</Heading>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {BRAND_SWATCHES.map((s) => (
            <div key={s.name} className="flex flex-col gap-2">
              <div
                className="h-20 rounded-[var(--radius-card)] border border-border"
                style={{ backgroundColor: s.hexFallback }}
              />
              <div>
                <p className="font-sans text-sm font-semibold text-foreground">{s.name}</p>
                <Caption>{s.hexFallback}</Caption>
                <Caption className="block">{s.role}</Caption>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Heading as="h3">Semantic tokens (§4.1.2)</Heading>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {SEMANTIC_SWATCHES.map((s) => (
            <Swatch key={s.name} label={s.name} bgClassName={`bg-${s.bg}`} textClassName={`text-${s.fg}`} caption={`text-${s.fg} on bg-${s.bg}`} />
          ))}
        </div>
      </div>
    </div>
  ),
};

export const Typography: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <Display>Fonyuy Live — Douala</Display>
      <Heading as="h1">Heading 1 — Événement à l&apos;affiche</Heading>
      <Heading as="h2">Heading 2 — Catégories de billets</Heading>
      <Heading as="h3">Heading 3 — Détails de l&apos;organisateur</Heading>
      <Heading as="h4">Heading 4 — Politique de remboursement</Heading>
      <Body>
        Corps de texte en français : présentez-vous à l&apos;entrée avec votre billet électronique.
        Les caractères accentués (é, è, à, ç, œ) doivent rester parfaitement lisibles.
      </Body>
      <Body muted>Texte secondaire (Stone) : ouverture des portes à 19h00.</Body>
      <div className="flex items-baseline gap-4">
        <Price>5,000 XAF</Price>
        <Price>12,500 XAF</Price>
        <Price>120,000 XAF</Price>
      </div>
      <Caption>
        Interface: Plus Jakarta Sans (body, buttons, forms, prices) · Display: Bricolage Grotesque
        (hero headlines, artist/tour names only — never forms, prices, checkout, or the scanner).
      </Caption>
    </div>
  ),
};

export const Buttons: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      {(['primary', 'secondary', 'outline', 'ghost', 'destructive', 'link'] as const).map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-3">
          <Caption className="w-24 shrink-0 capitalize">{variant}</Caption>
          <Button variant={variant}>Default</Button>
          <Button variant={variant} disabled>
            Disabled
          </Button>
          <Button variant={variant} loading>
            Loading
          </Button>
        </div>
      ))}
      <Caption>
        Hover/focus/active aren&apos;t simulated here — tab to each button or hover with a real
        pointer in this canvas to check the live --primary-hover / --primary-active states.
      </Caption>
    </div>
  ),
};

export const Cards: Story = {
  render: () => (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <EventCard
        title="Fonyuy Live — Bamenda Night 1"
        cityName="Bamenda"
        venueName="Bamenda Congress Hall"
        startsAtUtc="2026-12-12T19:00:00.000Z"
        startingPriceXaf={5000}
        imageUrl="/placeholders/show-hero-placeholder.svg"
        href="/fr/shows/bamenda/fonyuy-live-night-1"
        locale="fr"
        startingFromLabel="À partir de"
        ctaLabel="Acheter"
      />
      <TourCard
        title="Grassfields & Coast Tour 2026"
        artistName="Fonyuy"
        showsCount={4}
        showsLabel="concerts"
        dateRangeLabel="12–28 Déc 2026"
        imageUrl="/placeholders/show-hero-placeholder.svg"
        href="/fr/tours"
        ctaLabel="Voir la tournée"
      />
      <div className="flex flex-col gap-4">
        <ArtistCard
          name="Fonyuy"
          originCity="Bamenda"
          genre="Afro-Soul"
          imageUrl="/placeholders/show-hero-placeholder.svg"
          href="/fr/artists/fonyuy"
        />
        <OrganizerStatCard label="Billets vendus" value="1 248" helper="+18% cette semaine" icon="users" />
      </div>
      <TicketCard
        ticket={MOCK_TICKETS[0]!}
        locale="fr"
        statusLabel="Billet Valide"
        orderRefLabel="Réf. commande"
        showAtGateLabel="Présentez ce code QR à l'entrée du lieu"
      />
    </div>
  ),
};

export const Navigation: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div>
        <Caption>Desktop</Caption>
        <div className="mt-2 flex items-center justify-between rounded-[var(--radius-card)] border border-border bg-surface px-6 py-3">
          <span className="font-display text-lg font-bold text-foreground">VENUO</span>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              Découvrir
            </Button>
            <Button variant="ghost" size="sm">
              Organisateurs
            </Button>
            <LocaleSwitcher />
            <Button variant="primary" size="sm">
              Mes billets
            </Button>
          </div>
        </div>
      </div>
      <div>
        <Caption>Mobile (375px)</Caption>
        <div className="mt-2 flex w-[375px] items-center justify-between rounded-[var(--radius-card)] border border-border bg-surface px-4 py-3">
          <span className="font-display text-base font-bold text-foreground">VENUO</span>
          <div className="flex items-center gap-1">
            <LocaleSwitcher />
            <Button variant="ghost" size="icon" aria-label="Menu">
              <span className="block h-0.5 w-4 bg-foreground" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  ),
};

export const FormFields: Story = {
  render: () => (
    <div className="flex max-w-md flex-col gap-6">
      <FormField id="cs-name" label="Nom complet" hint="Tel qu'indiqué sur votre pièce d'identité" required>
        <Input id="cs-name" placeholder="Ngum Clarisse" />
      </FormField>
      <FormField id="cs-email-error" label="Adresse e-mail" error="Veuillez saisir une adresse e-mail valide." required>
        <Input id="cs-email-error" type="email" defaultValue="invalid-email" error />
      </FormField>
      <FormField id="cs-ref" label="Référence commande">
        <Input id="cs-ref" defaultValue="VNU-2026-849201" disabled />
      </FormField>
      <PhoneInput
        id="cs-phone"
        label="Numéro Mobile Money"
        hint="Numéro camerounais (+237) MTN MoMo ou Orange Money"
        value="677 12 34 56"
        onChange={() => {}}
        required
      />
    </div>
  ),
};

export const TicketAndPaymentStates: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div>
        <Caption>Ticket / payment status badges</Caption>
        <div className="mt-2 flex flex-wrap gap-2">
          <StatusBadge status="VALID" label="Valid" />
          <StatusBadge status="ALREADY_SCANNED" label="Already Scanned" />
          <StatusBadge status="INVALID" label="Invalid" />
          <StatusBadge status="PENDING" label="Pending" />
          <StatusBadge status="FAILED" label="Failed" />
          <StatusBadge status="EXPIRED" label="Expired" />
          <StatusBadge status="CANCELLED" label="Cancelled" />
        </div>
      </div>

      <div>
        <Caption>Scanner results (never a Laterite button)</Caption>
        <div className="mt-2 grid gap-6 sm:grid-cols-2">
          <ScannerResultScreen
            status="VALID"
            headline="VALID"
            holderName="Ngum Clarisse"
            categoryName="VIP Lounge"
            scanNextLabel="Scan Next Ticket"
            onScanNext={() => {}}
          />
          <ScannerResultScreen
            status="ALREADY_SCANNED"
            headline="ALREADY SCANNED"
            holderName="Talla Boris"
            categoryName="Standard"
            detailMessage="Scanned at 19:42 WAT · Gate B"
            scanNextLabel="Scan Next Ticket"
            onScanNext={() => {}}
          />
        </div>
      </div>

      <div>
        <Caption>Payment status (honest pending state)</Caption>
        <div className="mt-2 max-w-md">
          <PaymentStatusScreen
            status="PENDING"
            statusLabel="En attente de validation"
            orderRef="VNU-2026-849201"
            title="En attente de confirmation"
            description="Validez la demande Mobile Money sur votre téléphone."
          />
        </div>
      </div>
    </div>
  ),
};

export const Surfaces: Story = {
  render: () => (
    <div className="grid gap-6 sm:grid-cols-2">
      <div data-theme="dark" className="rounded-[var(--radius-card)] bg-background p-6 text-foreground">
        <Caption>Dark surface (discovery, tour, show pages)</Caption>
        <Heading as="h3" className="mt-2">
          Ndop Indigo
        </Heading>
        <Button className="mt-4" variant="primary">
          Get Tickets
        </Button>
      </div>
      <div data-theme="light" className="rounded-[var(--radius-card)] bg-background p-6 text-foreground">
        <Caption>Light surface (checkout, forms, account, organizer)</Caption>
        <Heading as="h3" className="mt-2">
          Raffia Ivory
        </Heading>
        <Button className="mt-4" variant="primary">
          Pay Now
        </Button>
      </div>
      <Card className="sm:col-span-2">
        <CardContent className="flex flex-col items-center gap-2 py-6">
          <Caption>QR block — Deep Charcoal on White, every theme, no exceptions</Caption>
          <div className="rounded-[var(--radius-card)] border border-border bg-qr-background p-5 text-qr-foreground">
            <Badge variant="outline">qr-foreground on qr-background</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  ),
};

export const ChartColorOrder: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Caption>Approved series order — max 5 series, always paired with labels/markers, never color alone</Caption>
      <div className="flex flex-wrap gap-4">
        {[
          { label: '1. Indigo', className: 'bg-background border border-border', textClass: 'text-foreground', dark: true },
          { label: '2. Laterite', className: 'bg-primary', textClass: 'text-primary-foreground' },
          { label: '3. Forest', className: 'bg-success', textClass: 'text-success-foreground' },
          { label: '4. Stone', className: 'bg-muted-foreground', textClass: 'text-white' },
          { label: '5. Gold (Charcoal outline)', className: 'bg-accent border-2 border-foreground', textClass: 'text-accent-foreground' },
        ].map((s) => (
          <div
            key={s.label}
            data-theme={s.dark ? 'dark' : undefined}
            className={`flex h-14 items-center rounded-[var(--radius-control)] px-4 font-sans text-sm font-semibold ${s.className} ${s.textClass}`}
          >
            {s.label}
          </div>
        ))}
      </div>
    </div>
  ),
};

function ContrastResultsTable() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [rows, setRows] = useState<Array<{ name: string; theme: string; ratio: number; min: number; pass: boolean }>>([]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const computed: typeof rows = [];
    for (const pairing of CONTRAST_PAIRINGS) {
      for (const theme of pairing.themes) {
        const themedHost = el.querySelector(`[data-contrast-theme="${theme}"]`);
        if (!themedHost) continue;
        const fg = resolveCssVar(pairing.foreground, themedHost);
        const bg = resolveCssVar(pairing.background, themedHost);
        const ratio = contrastRatio(fg, bg);
        computed.push({ name: pairing.name, theme, ratio, min: pairing.minRatio, pass: ratio >= pairing.minRatio });
      }
    }
    setRows(computed);
  }, []);

  return (
    <div ref={rootRef} className="flex flex-col gap-4">
      {/* display:none would stop the browser from resolving custom properties on these
          probes, so they're rendered zero-size instead of hidden outright. */}
      <div className="absolute h-0 w-0 overflow-hidden" aria-hidden="true">
        <div data-contrast-theme="light" data-theme="light" />
        <div data-contrast-theme="dark" data-theme="dark" />
      </div>
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border-strong">
            <th className="py-2 pr-4 font-sans font-semibold text-foreground">Pairing</th>
            <th className="py-2 pr-4 font-sans font-semibold text-foreground">Theme</th>
            <th className="py-2 pr-4 font-sans font-semibold text-foreground">Ratio</th>
            <th className="py-2 font-sans font-semibold text-foreground">Result</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={`${row.name}-${row.theme}`} className="border-b border-border">
              <td className="py-2 pr-4 text-foreground">{row.name}</td>
              <td className="py-2 pr-4 capitalize text-muted-foreground">{row.theme}</td>
              <td className="py-2 pr-4 tabular-nums text-foreground">
                {row.ratio.toFixed(2)}:1 (needs {row.min}:1)
              </td>
              <td className="py-2">
                <StatusBadge status={row.pass ? 'VALID' : 'INVALID'} label={row.pass ? 'Pass' : 'Fail'} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Caption>
        Computed live from getComputedStyle() against the tokens actually rendered on this page —
        the same CONTRAST_PAIRINGS list the Vitest suite in packages/ui/src/tokens/contrast.test.ts
        asserts against.
      </Caption>
    </div>
  );
}

export const ContrastResults: Story = {
  render: () => <ContrastResultsTable />,
};
