import type { Meta, StoryObj } from '@storybook/react';
import { useTranslations } from 'next-intl';
import { Alert } from '@venuo/ui';

const meta: Meta = {
  title: 'Base UI/Alert',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Alert only renders the title/description strings it is given — every story below sources them from the real next-intl message files (en.json/fr.json), never hard-coded copy, demonstrating the required consumption pattern.',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

function Demo() {
  const tErrors = useTranslations('errors');
  const tCheckout = useTranslations('checkout');
  const tCommon = useTranslations('common');

  return (
    <div className="flex max-w-md flex-col gap-4">
      <Alert variant="info" description={tCheckout('paymentPending')} />
      <Alert variant="success" description={tCheckout('paymentSuccessful')} />
      <Alert
        variant="warning"
        title={tErrors('rateLimited')}
        description={tCheckout('paymentExpired')}
        onDismiss={() => {}}
        dismissLabel={tCommon('dismiss')}
      />
      <Alert variant="destructive" description={tErrors('server')} />
    </div>
  );
}

export const AllVariants: Story = {
  render: () => <Demo />,
};
