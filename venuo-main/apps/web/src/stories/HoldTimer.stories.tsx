import type { Meta, StoryObj } from '@storybook/react';
import { useTranslations } from 'next-intl';
import { HoldTimer } from '@venuo/ui';

const meta: Meta = {
  title: 'VENUO/HoldTimer',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Receives the server-issued expiry timestamp as a prop and never computes expiry itself (§6.4). Recomputes remaining time from that timestamp on every tick so a backgrounded tab never drifts.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

function Demo({ secondsFromNow, totalSeconds }: { secondsFromNow: number; totalSeconds: number }) {
  const t = useTranslations('checkout');
  const expiresAtUtc = new Date(Date.now() + secondsFromNow * 1000).toISOString();

  return (
    <div className="max-w-sm">
      <HoldTimer
        expiresAtUtc={expiresAtUtc}
        totalSeconds={totalSeconds}
        label={t('ticketsHeldLabel')}
        expiredLabel={t('holdExpiredLabel')}
      />
    </div>
  );
}

export const PlentyOfTime: Story = {
  render: () => <Demo secondsFromNow={570} totalSeconds={600} />,
};

export const UnderOneMinute: Story = {
  render: () => <Demo secondsFromNow={45} totalSeconds={600} />,
};

export const Expired: Story = {
  render: () => <Demo secondsFromNow={-5} totalSeconds={600} />,
};
