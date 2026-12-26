import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '../Text/Text';
import { Tabs } from './Tabs';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  parameters: { layout: 'padded' },
  args: {
    label: 'Product information',
    items: [
      {
        id: 'details',
        label: 'Details',
        content: <Text>A wool blanket, woven in Yorkshire. It measures 130 by 180cm.</Text>,
      },
      {
        id: 'delivery',
        label: 'Delivery',
        content: <Text>Free delivery in 3 to 5 days, or £5 for the next day.</Text>,
      },
      {
        id: 'returns',
        label: 'Returns',
        content: <Text>Send it back within 30 days for a full refund.</Text>,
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
