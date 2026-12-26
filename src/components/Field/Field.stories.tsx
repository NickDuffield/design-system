import type { Meta, StoryObj } from '@storybook/react-vite';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Field } from './Field';

const meta = {
  title: 'Components/Field',
  component: Field,
  parameters: {
    usage: {
      do: [
        'Pass everything it gives you to the control, so that the label and messages stay linked to it.',
        'Say how to fix the problem in the error, such as “Choose a delivery date”.',
      ],
      dont: [
        'Don’t wrap it around a Text input, Textarea or Select, because the label would appear twice.',
        'Don’t use it for a Checkbox, Radio or Switch, which have their own labels.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    label: 'Delivery date',
    hint: 'We deliver Monday to Saturday.',
    children: (control) => <input type="date" {...control} />,
  },
  argTypes: {
    label: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'text' },
    children: { control: false },
  },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Wrapped around a date picker, which has no component of its own. */
export const Default: Story = {};

export const WithError: Story = {
  args: { error: 'Choose a delivery date.' },
};
