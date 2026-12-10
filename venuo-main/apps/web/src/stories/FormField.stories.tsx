import type { Meta, StoryObj } from '@storybook/react';
import { FormField, Input } from '@venuo/ui';
import { PhoneInput } from '@/components/venuo/phone-input';

const meta: Meta<typeof FormField> = {
  title: 'Base UI/FormField',
  component: FormField,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof FormField>;

export const Default: Story = {
  render: () => (
    <div className="max-w-md">
      <FormField id="name" label="Nom complet" hint="Tel qu'indiqué sur votre pièce d'identité" required>
        <Input id="name" placeholder="Ngum Clarisse" />
      </FormField>
    </div>
  ),
};

export const ErrorState: Story = {
  render: () => (
    <div className="max-w-md">
      <FormField
        id="email-error"
        label="Adresse e-mail"
        error="Veuillez saisir une adresse e-mail valide."
        required
      >
        <Input id="email-error" type="email" defaultValue="invalid-email" error />
      </FormField>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="max-w-md">
      <FormField id="disabled-field" label="Référence commande">
        <Input id="disabled-field" defaultValue="VNU-2026-849201" disabled />
      </FormField>
    </div>
  ),
};

export const CameroonPhone: Story = {
  render: () => (
    <div className="max-w-md">
      <PhoneInput
        id="momo-phone"
        label="Numéro Mobile Money"
        hint="Numéro camerounais (+237) MTN MoMo ou Orange Money"
        value="677 12 34 56"
        onChange={() => {}}
        required
      />
    </div>
  ),
};
