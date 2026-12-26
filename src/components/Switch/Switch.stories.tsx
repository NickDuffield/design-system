import type { Meta, StoryObj } from '@storybook/react-vite';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Switch } from './Switch';

const meta = {
  title: 'Components/Switch',
  component: Switch,
  parameters: {
    usage: {
      do: [
        'Name the setting itself, such as “Order updates by text”.',
        'Turn it back and explain the problem if the change doesn’t save.',
      ],
      dont: [
        'Don’t change the label when it’s turned on or off.',
        'Don’t use it for agreeing to terms. Use a Checkbox.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    label: 'Order updates by text',
    disabled: false,
  },
  argTypes: {
    label: { control: 'text' },
    hint: { control: 'text' },
    disabled: { control: 'boolean', description: 'Stops the switch being used.' },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {};

export const On: Story = {
  args: { defaultChecked: true },
};

export const WithHint: Story = {
  args: { hint: 'Your network may charge for replies.', defaultChecked: true },
};

export const Disabled: Story = {
  args: { disabled: true },
};
