import type { Meta, StoryObj } from '@storybook/react-vite';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Tabs } from './Tabs';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  parameters: {
    layout: 'padded',
    usage: {
      do: [
        'Keep labels to one or two words.',
        'Put the part that most people need first.',
      ],
      dont: [
        'Don’t hide something in a tab that everyone must read.',
        'Don’t use it for steps that people do in order.',
        'Don’t use so many that they don’t fit on one line.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    label: 'Product information',
    items: [
      {
        id: 'details',
        label: 'Details',
        content: <p>A wool blanket, woven in Yorkshire. It measures 130 by 180cm.</p>,
      },
      {
        id: 'delivery',
        label: 'Delivery',
        content: <p>Free delivery in 3 to 5 days, or £5 for the next day.</p>,
      },
      {
        id: 'returns',
        label: 'Returns',
        content: <p>Send it back within 30 days for a full refund.</p>,
      },
    ],
  },
  argTypes: {
    label: { control: 'text' },
    items: { control: false },
    value: { control: false },
    defaultValue: { control: false },
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Use the left and right arrow keys to move between tabs. */
export const Default: Story = {};

export const StartsOnAnotherTab: Story = {
  args: { defaultValue: 'delivery' },
};
