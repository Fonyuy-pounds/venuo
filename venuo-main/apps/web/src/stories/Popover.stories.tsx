import type { Meta, StoryObj } from '@storybook/react';
import { Button, Popover, PopoverContent, PopoverTrigger } from '@venuo/ui';

const meta: Meta = {
  title: 'Base UI/Popover',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => (
    <Popover defaultOpen>
      <PopoverTrigger asChild>
        <Button variant="outline">Filtrer par date</Button>
      </PopoverTrigger>
      <PopoverContent>
        <p className="font-sans text-sm font-semibold text-foreground">Filtrer par date</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Choisissez une période pour affiner les résultats.
        </p>
      </PopoverContent>
    </Popover>
  ),
};
