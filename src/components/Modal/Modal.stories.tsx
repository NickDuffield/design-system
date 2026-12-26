import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ReactNode } from 'react';
import { expect, screen } from 'storybook/test';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Button } from '../Button/Button';
import { TextInput } from '../TextInput/TextInput';
import { Modal, type ModalProps } from './Modal';

const meta = {
  title: 'Components/Modal',
  component: Modal,
  parameters: {
    usage: {
      do: [
        'Ask one clear question or give one short task.',
        'Name the action on the button, such as “Cancel order”, instead of “Yes” or “OK”.',
      ],
      dont: [
        'Don’t open one that people didn’t ask for.',
        'Don’t open a modal from another modal.',
        'Don’t use it for a long form. Give that its own page.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    open: false,
    onClose: () => {},
    title: 'Cancel this order?',
  },
  argTypes: {
    title: { control: 'text' },
    open: { control: false },
    onClose: { control: false },
    children: { control: false },
    actions: { control: false },
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

function Example({
  trigger,
  actions,
  ...props
}: Omit<ModalProps, 'open' | 'onClose' | 'actions'> & {
  trigger: string;
  actions: (close: () => void) => ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>{trigger}</Button>
      <Modal {...props} open={open} onClose={close} actions={actions(close)} />
    </>
  );
}

/** Press the button to open it. */
export const Confirmation: Story = {
  render: ({ title }) => (
    <Example
      trigger="Cancel order"
      title={title}
      actions={(close) => (
        <>
          <Button variant="secondary" onClick={close}>
            Keep order
          </Button>
          <Button onClick={close}>Cancel order</Button>
        </>
      )}
    >
      <p>We’ll refund your card within 5 days. You can’t undo this.</p>
    </Example>
  ),
};

export const WithForm: Story = {
  args: { title: 'Change delivery address' },
  render: ({ title }) => (
    <Example
      trigger="Change address"
      title={title}
      actions={(close) => <Button onClick={close}>Save address</Button>}
    >
      <TextInput label="Street" autoComplete="street-address" />
      <TextInput label="Postcode" autoComplete="postal-code" />
    </Example>
  ),
};

export const ConfirmationOpen: Story = {
  ...Confirmation,
  // Left out of the sidebar and docs, because it only checks accessibility while open.
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel order' }));
    await expect(await screen.findByRole('dialog')).toBeVisible();
  },
};

export const WithFormOpen: Story = {
  ...WithForm,
  // Left out of the sidebar and docs, because it only checks accessibility while open.
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Change address' }));
    await expect(await screen.findByRole('dialog')).toBeVisible();
  },
};
