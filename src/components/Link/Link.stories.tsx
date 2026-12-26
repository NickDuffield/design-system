import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from '../Text/Text';
import { Link } from './Link';

const meta = {
  title: 'Components/Link',
  component: Link,
  args: {
    children: 'Track your order',
    href: '#',
  },
  argTypes: {
    children: { control: 'text', description: 'The link text. Say where it goes.' },
    href: { control: 'text' },
  },
  render: (args) => (
    <Text>
      <Link {...args} />
    </Text>
  ),
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InSentence: Story = {
  args: { children: 'change your delivery address' },
  render: (args) => (
    <Text>
      You can <Link {...args} /> until your order ships.
    </Text>
  ),
};

/** The link shrinks to match small text. */
export const InSmallText: Story = {
  args: { children: 'returns policy' },
  render: (args) => (
    <Text size="small" tone="muted">
      Read our <Link {...args} /> before you send anything back.
    </Text>
  ),
};
