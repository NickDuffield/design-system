import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '../Text/Text';
import { Skeleton } from './Skeleton';

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  args: {
    shape: 'text',
    width: 240,
  },
  argTypes: {
    shape: { control: 'inline-radio', options: ['text', 'block', 'circle'] },
    width: { control: 'text' },
    height: { control: 'text' },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TextLine: Story = {
  render: (args) => (
    <Text as="div">
      <Skeleton {...args} />
    </Text>
  ),
};

export const Block: Story = {
  args: { shape: 'block', width: 240, height: 120 },
};

export const Circle: Story = {
  args: { shape: 'circle', width: 44 },
};

/** Several together, in the shape of what is on its way. */
export const Together: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--space-12)', width: 280 }}>
      <Skeleton shape="circle" width={44} />
      <Text as="div" style={{ flex: 1 }}>
        <Skeleton width="60%" />
        <Skeleton />
      </Text>
    </div>
  ),
};
