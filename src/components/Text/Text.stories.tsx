import type { Meta, StoryObj } from '@storybook/react-vite';
import { Text } from './Text';

const meta = {
  title: 'Components/Text',
  component: Text,
  args: {
    children: 'Your order will arrive on Tuesday between 9am and 1pm.',
    size: 'medium',
    tone: 'default',
    strong: false,
    as: 'p',
  },
  argTypes: {
    children: { control: 'text', description: 'The text to show.' },
    size: { control: 'inline-radio', options: ['large', 'medium', 'small'] },
    tone: { control: 'inline-radio', options: ['default', 'muted'] },
    strong: { control: 'boolean' },
    as: { control: 'inline-radio', options: ['p', 'span', 'div'] },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Medium: Story = {};

export const Large: Story = {
  args: { size: 'large' },
};

export const Small: Story = {
  args: { size: 'small' },
};

export const Strong: Story = {
  args: { strong: true },
};

export const Muted: Story = {
  args: { tone: 'muted' },
};
