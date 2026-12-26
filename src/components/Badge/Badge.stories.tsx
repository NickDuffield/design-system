import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  args: {
    children: 'Draft',
    tone: 'neutral',
  },
  argTypes: {
    children: { control: 'text', description: 'The badge text. Keep it to one or two words.' },
    tone: {
      control: 'inline-radio',
      options: ['neutral', 'info', 'success', 'warning', 'error'],
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {};

export const Tones: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-8)' }}>
      <Badge>Draft</Badge>
      <Badge tone="info">In transit</Badge>
      <Badge tone="success">Delivered</Badge>
      <Badge tone="warning">Delayed</Badge>
      <Badge tone="error">Cancelled</Badge>
    </div>
  ),
};
