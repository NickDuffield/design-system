import type { Meta, StoryObj } from '@storybook/react-vite';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { TextInput } from './TextInput';

const meta = {
  title: 'Components/Text input',
  component: TextInput,
  parameters: {
    usage: {
      do: [
        'Say how to fix the problem in the error, such as “Enter an email address that includes an @ sign”.',
        'Set the right type, such as email, so that phones show the right keyboard.',
      ],
      dont: [
        'Don’t put instructions in placeholder text, because it disappears when people type. Use the hint.',
        'Don’t use it for long answers. Use a Textarea.',
      ],
    } satisfies UsageGuidance,
  },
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
