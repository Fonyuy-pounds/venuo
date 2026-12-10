import type { Meta, StoryObj } from '@storybook/react';
import { Stepper } from '@venuo/ui';

const CHECKOUT_STEPS = [
  { label: 'Sélection' },
  { label: 'Coordonnées' },
  { label: 'Paiement' },
  { label: 'Confirmation' },
];

const meta: Meta<typeof Stepper> = {
  title: 'Base UI/Stepper',
  component: Stepper,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Stepper>;

export const FirstStep: Story = {
  args: {
    steps: CHECKOUT_STEPS,
    currentStep: 0,
    stepLabel: 'Étape 1 sur 4',
  },
};

export const MiddleStep: Story = {
  args: {
    steps: CHECKOUT_STEPS,
    currentStep: 2,
    stepLabel: 'Étape 3 sur 4',
  },
};

export const LastStep: Story = {
  args: {
    steps: CHECKOUT_STEPS,
    currentStep: 3,
    stepLabel: 'Étape 4 sur 4',
  },
};
