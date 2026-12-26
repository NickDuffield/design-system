import type { Meta, StoryObj } from '@storybook/react-vite';
import { Textarea } from './Textarea';

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  args: {
    label: 'Delivery instructions',
    rows: 4,
    disabled: false,
  },
  argTypes: {
    label: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean', description: 'Stops the field being used.' },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHint: Story = {
  args: { hint: 'Tell the courier about gates, dogs or a safe place.' },
};

export const WithError: Story = {
  args: {
    label: 'What went wrong?',
    defaultValue: 'Broken',
    error: 'Add a little more detail so that we can help.',
  },
};

export const Disabled: Story = {
  args: { disabled: true },
};
