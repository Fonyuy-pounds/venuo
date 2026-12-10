import type { Meta, StoryObj } from '@storybook/react';
import { Progress } from '@venuo/ui';

const meta: Meta<typeof Progress> = {
  title: 'Base UI/Progress',
  component: Progress,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Progress>;

export const AllTonesAndLevels: Story = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-4">
      <Progress value={25} tone="primary" />
      <Progress value={60} tone="primary" />
      <Progress value={80} tone="success" />
      <Progress value={15} tone="warning" />
      <Progress value={100} tone="destructive" />
    </div>
  ),
};
