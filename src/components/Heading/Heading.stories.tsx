import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from './Heading';

const meta = {
  title: 'Components/Heading',
  component: Heading,
  args: {
    children: 'Delivery details',
    level: 2,
  },
  argTypes: {
    children: { control: 'text', description: 'The heading text.' },
    level: { control: 'inline-radio', options: [1, 2, 3, 4, 5, 6] },
    size: { control: 'select', options: ['xlarge', 'large', 'medium', 'small', 'xsmall'] },
  },
} satisfies Meta<typeof Heading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Each level has its own size. Levels 5 and 6 share the smallest. */
export const Levels: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--space-16)' }}>
      <Heading level={1}>Level 1 heading</Heading>
      <Heading level={2}>Level 2 heading</Heading>
      <Heading level={3}>Level 3 heading</Heading>
      <Heading level={4}>Level 4 heading</Heading>
      <Heading level={5}>Level 5 heading</Heading>
      <Heading level={6}>Level 6 heading</Heading>
    </div>
  ),
};

/** A level 2 heading that looks smaller, for tight spaces such as a side panel. */
export const CustomSize: Story = {
  args: { level: 2, size: 'small' },
};
