import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Combobox, FormField } from '@venuo/ui';

const CITY_OPTIONS = [
  { value: 'bamenda', label: 'Bamenda' },
  { value: 'douala', label: 'Douala' },
  { value: 'yaounde', label: 'Yaoundé' },
  { value: 'buea', label: 'Buea' },
  { value: 'limbe', label: 'Limbé' },
];

const meta: Meta = {
  title: 'Base UI/Combobox',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

function ControlledCombobox() {
  const [value, setValue] = useState<string | undefined>(undefined);
  return (
    <div className="max-w-sm">
      <FormField id="city-combobox" label="Ville">
        <Combobox
          id="city-combobox"
          options={CITY_OPTIONS}
          value={value}
          onChange={setValue}
          placeholder="Rechercher une ville..."
          noResultsLabel="Aucune ville trouvée"
        />
      </FormField>
    </div>
  );
}

export const Default: Story = {
  render: () => <ControlledCombobox />,
};

export const Disabled: Story = {
  render: () => (
    <div className="max-w-sm">
      <FormField id="city-combobox-disabled" label="Ville">
        <Combobox
          id="city-combobox-disabled"
          options={CITY_OPTIONS}
          value="bamenda"
          onChange={() => {}}
          noResultsLabel="Aucune ville trouvée"
          disabled
        />
      </FormField>
    </div>
  ),
};

export const ErrorState: Story = {
  render: () => (
    <div className="max-w-sm">
      <FormField id="city-combobox-error" label="Ville" error="Veuillez choisir une ville." required>
        <Combobox
          id="city-combobox-error"
          options={CITY_OPTIONS}
          value={undefined}
          onChange={() => {}}
          placeholder="Rechercher une ville..."
          noResultsLabel="Aucune ville trouvée"
          error
        />
      </FormField>
    </div>
  ),
};
