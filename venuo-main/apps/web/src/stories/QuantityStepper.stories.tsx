import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { QuantityStepper } from '@venuo/ui';

const meta: Meta<typeof QuantityStepper> = {
  title: 'Base UI/QuantityStepper',
  component: QuantityStepper,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof QuantityStepper>;

function Controlled({ max }: { max: number }) {
  const [value, setValue] = useState(0);
  return (
    <QuantityStepper
      value={value}
      max={max}
      onChange={setValue}
      decreaseLabel="Diminuer la quantité pour VIP Lounge"
      increaseLabel="Augmenter la quantité pour VIP Lounge"
    />
  );
}

export const Default: Story = {
  render: () => <Controlled max={8} />,
};

/** max comes from the server's availableQuantity — here it's artificially 2 to show the ceiling. */
export const NearServerLimit: Story = {
  render: () => <Controlled max={2} />,
};

export const Disabled: Story = {
  args: {
    value: 2,
    max: 8,
    onChange: () => {},
    decreaseLabel: 'Diminuer la quantité',
    increaseLabel: 'Augmenter la quantité',
    disabled: true,
  },
};
