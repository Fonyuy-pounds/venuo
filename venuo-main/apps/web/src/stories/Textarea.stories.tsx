import type { Meta, StoryObj } from '@storybook/react';
import { FormField, Textarea } from '@venuo/ui';

const meta: Meta<typeof Textarea> = {
  title: 'Base UI/Textarea',
  component: Textarea,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  render: () => (
    <div className="max-w-md">
      <FormField id="organizer-bio" label="Description de l'événement">
        <Textarea
          id="organizer-bio"
          placeholder="Décrivez votre événement, le programme et les artistes invités..."
        />
      </FormField>
    </div>
  ),
};

export const WithValue: Story = {
  render: () => (
    <div className="max-w-md">
      <FormField id="organizer-bio-value" label="Description de l'événement">
        <Textarea
          id="organizer-bio-value"
          defaultValue="Une nuit de musique live avec Fonyuy et des artistes invités, suivie d'un after-party."
        />
      </FormField>
    </div>
  ),
};

export const ErrorState: Story = {
  render: () => (
    <div className="max-w-md">
      <FormField
        id="organizer-bio-error"
        label="Description de l'événement"
        error="La description doit contenir au moins 20 caractères."
        required
      >
        <Textarea id="organizer-bio-error" defaultValue="Trop court" error />
      </FormField>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="max-w-md">
      <FormField id="organizer-bio-disabled" label="Description de l'événement">
        <Textarea
          id="organizer-bio-disabled"
          defaultValue="Cette description ne peut plus être modifiée."
          disabled
        />
      </FormField>
    </div>
  ),
};
