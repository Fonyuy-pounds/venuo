import type { Meta, StoryObj } from '@storybook/react';
import { PaymentStatusScreen } from '@/components/venuo/payment-status-screen';
import { ScannerResultScreen } from '@/components/venuo/scanner-result-screen';
import { StatusBadge } from '@/components/venuo/status-badge';
import { TicketCard } from '@/components/venuo/ticket-card';
import { MOCK_TICKETS } from '@/services/mocks/fixtures';

const meta: Meta = {
  title: 'VENUO/Tickets & Scanner',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const TicketPreview: Story = {
  render: () => (
    <div className="max-w-md">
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

export const AllStatusBadges: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <StatusBadge status="VALID" label="Valid" />
      <StatusBadge status="INVALID" label="Invalid" />
      <StatusBadge status="ALREADY_SCANNED" label="Already Scanned" />
      <StatusBadge status="PENDING" label="Pending" />
      <StatusBadge status="EXPIRED" label="Expired" />
      <StatusBadge status="CANCELLED" label="Cancelled" />
      <StatusBadge status="SUCCESSFUL" label="Successful" />
      <StatusBadge status="FAILED" label="Failed" />
    </div>
  ),
};

export const ScannerResults: Story = {
  render: () => (
    <div className="grid max-w-2xl gap-6 sm:grid-cols-2">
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
  ),
};

export const PaymentPending: Story = {
  render: () => (
    <div className="max-w-md">
      <PaymentStatusScreen
        status="PENDING"
        statusLabel="En attente de validation"
        orderRef="VNU-2026-849201"
        title="En attente de confirmation"
        description="Validez la demande Mobile Money sur votre téléphone."
      />
    </div>
  ),
};
