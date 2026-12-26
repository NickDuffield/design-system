import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from './Field';

const meta = {
  title: 'Components/Field',
  component: Field,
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
