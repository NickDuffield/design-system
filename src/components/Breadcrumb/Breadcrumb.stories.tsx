import type { Meta, StoryObj } from '@storybook/react-vite';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Breadcrumb } from './Breadcrumb';

const meta = {
  title: 'Components/Breadcrumb',
  component: Breadcrumb,
  parameters: {
    usage: {
      do: [
        'Use it on sites with several levels of pages.',
        'Use the same names as the pages themselves.',
      ],
      dont: [
        'Don’t use it as the only way to get around. It adds to the main navigation.',
        'Don’t use it for the steps of a task, such as a checkout.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    items: [
      { label: 'Home', href: '#' },
      { label: 'Bedroom', href: '#' },
      { label: 'Blankets', href: '#' },
      { label: 'Wool blanket' },
    ],
  },
  argTypes: {
    items: { control: 'object' },
  },
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
