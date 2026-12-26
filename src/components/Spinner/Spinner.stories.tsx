import type { Meta, StoryObj } from '@storybook/react-vite';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Spinner } from './Spinner';

const meta = {
  title: 'Components/Spinner',
  component: Spinner,
  parameters: {
    usage: {
      do: [
        'Place it where the result will appear.',
        'Say what’s loading in the label, such as “Loading your orders”.',
      ],
      dont: [
        'Don’t show it for waits under a second, because a flash is distracting.',
        'Don’t show several at once. Use one for the whole area.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    size: 'medium',
    label: 'Loading your orders',
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    label: { control: 'text' },
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Medium: Story = {};

export const Small: Story = {
  args: { size: 'small' },
};

export const Large: Story = {
  args: { size: 'large' },
};
