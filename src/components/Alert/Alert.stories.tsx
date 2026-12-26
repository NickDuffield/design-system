import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Button } from '../Button/Button';
import { Link } from '../Link/Link';
import { Alert, type AlertProps } from './Alert';

const meta = {
  title: 'Components/Alert',
  component: Alert,
  parameters: {
    layout: 'padded',
    usage: {
      do: [
        'Place it next to what it’s about, or at the top of the page if it affects everything.',
        'Say what happened, then what to do next.',
      ],
      dont: [
        'Don’t stack several together. Combine them, or show only the most important.',
        'Don’t use it for a mistake in one field. Show the error on the field itself.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    tone: 'info',
    title: 'Deliveries are slower this week',
    children: 'Allow two extra days for your order to arrive.',
  },
  argTypes: {
    tone: { control: 'inline-radio', options: ['info', 'success', 'warning', 'error'] },
    title: { control: 'text' },
    children: { control: 'text' },
    onDismiss: { control: false },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};

export const Success: Story = {
  args: {
    tone: 'success',
    title: 'Your order is placed',
    children: 'We’ve emailed your receipt.',
  },
};

export const Warning: Story = {
  args: {
    tone: 'warning',
    title: 'Your card expires this month',
    children: (
      <>
        <Link href="#">Update your card</Link> to keep your subscription going.
      </>
    ),
  },
};

export const Error: Story = {
  args: {
    tone: 'error',
    title: 'Your payment didn’t go through',
    children: 'Check your card details and try again.',
  },
};

/** The title is optional, for messages that only need one line. */
export const MessageOnly: Story = {
  args: { title: undefined, children: 'Your basket is saved for 30 days.' },
};

function DismissibleExample(props: AlertProps) {
  const [open, setOpen] = useState(true);
  return open ? (
    <Alert {...props} onDismiss={() => setOpen(false)} />
  ) : (
    <Button variant="secondary" onClick={() => setOpen(true)}>
      Show the alert again
    </Button>
  );
}

export const Dismissible: Story = {
  render: (args) => <DismissibleExample {...args} />,
};
