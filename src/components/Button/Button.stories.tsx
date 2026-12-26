import type { Meta, StoryObj } from '@storybook/react-vite';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Button } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    usage: {
      do: [
        'Start the label with a verb that says what happens, such as “Save changes”.',
        'Use one primary button for the main action, and secondary for the rest.',
      ],
      dont: [
        'Don’t use it to go to another page. Use a Link.',
        'Don’t disable it because a form isn’t finished. Let people press it, then show what’s missing.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    children: 'Save changes',
    variant: 'primary',
    disabled: false,
  },
  argTypes: {
    children: { control: 'text', description: 'The button label.' },
    variant: { control: 'inline-radio', options: ['primary', 'secondary'] },
    disabled: { control: 'boolean', description: 'Stops the button being used.' },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: { variant: 'secondary', children: 'Cancel' },
};

export const Disabled: Story = {
  args: { disabled: true },
};
