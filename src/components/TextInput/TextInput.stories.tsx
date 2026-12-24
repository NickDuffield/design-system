import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextInput } from './TextInput';

const meta = {
  title: 'Components/Text input',
  component: TextInput,
  args: {
    label: 'Full name',
    disabled: false,
  },
  argTypes: {
    label: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean', description: 'Stops the field being used.' },
  },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHint: Story = {
  args: {
    label: 'Email address',
    type: 'email',
    hint: 'We’ll send your receipt here.',
  },
};

export const WithError: Story = {
  args: {
    label: 'Email address',
    type: 'email',
    defaultValue: 'nick.example.com',
    error: 'Enter an email address that includes an @ sign.',
  },
};

export const Disabled: Story = {
  args: { disabled: true },
};
