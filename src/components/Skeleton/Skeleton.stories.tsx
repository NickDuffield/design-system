import type { Meta, StoryObj } from '@storybook/react-vite';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Skeleton } from './Skeleton';

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
  parameters: {
    usage: {
      do: [
        'Match the size and layout of what’s loading.',
        'Show only the main shapes, such as a photo and two lines of text.',
      ],
      dont: [
        'Don’t use it for an action, such as saving. Use a Spinner.',
        'Don’t leave it up if loading fails. Replace it with an Alert that says what to do.',
      ],
    } satisfies UsageGuidance,
  },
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
      <div style={{ flex: 1 }}>
        <Skeleton width="60%" />
        <Skeleton />
      </div>
    </div>
  ),
};
