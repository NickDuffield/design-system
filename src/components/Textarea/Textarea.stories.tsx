import type { Meta, StoryObj } from '@storybook/react-vite';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Textarea } from './Textarea';

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
  parameters: {
    usage: {
      do: [
        'Match its height to the length of answer you expect.',
        'Use the hint to say what to include, and any limit on length.',
      ],
      dont: [
        'Don’t put instructions in placeholder text, because it disappears when people type. Use the hint.',
      ],
    } satisfies UsageGuidance,
  },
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
