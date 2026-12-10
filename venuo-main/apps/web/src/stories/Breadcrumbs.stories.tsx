import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumbs } from '@venuo/ui';

const meta: Meta<typeof Breadcrumbs> = {
  title: 'Base UI/Breadcrumbs',
  component: Breadcrumbs,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Breadcrumbs>;

export const Default: Story = {
  args: {
    label: "Fil d'Ariane",
    items: [
      { label: 'Accueil', href: '/fr' },
      { label: 'Bamenda', href: '/fr/discover/bamenda' },
      { label: 'Fonyuy Live — Bamenda Night 1' },
    ],
  },
};

export const TwoLevels: Story = {
  args: {
    label: "Fil d'Ariane",
    items: [{ label: 'Tableau de bord', href: '/fr/organizer' }, { label: 'Nouvel événement' }],
  },
};
