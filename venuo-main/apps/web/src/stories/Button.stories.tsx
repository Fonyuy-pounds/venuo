import type { Meta, StoryObj } from '@storybook/react';
import { Ticket } from 'lucide-react';
import { Button } from '@venuo/ui';

const meta: Meta<typeof Button> = {
  title: 'Base UI/Button',
  component: Button,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Acheter des billets',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Voir les détails',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Partager',
  },
};

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    children: 'Annuler la commande',
  },
};

export const Loading: Story = {
  args: {
    variant: 'primary',
    loading: true,
    children: 'Validation en cours...',
  },
};

export const Disabled: Story = {
  args: {
    variant: 'primary',
    disabled: true,
    children: 'Complet',
  },
};

export const WithIcon: Story = {
  args: {
    variant: 'primary',
    children: (
      <>
        <Ticket className="h-4 w-4" aria-hidden="true" />
        <span>Get Tickets</span>
      </>
    ),
  },
};
