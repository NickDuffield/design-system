import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ReactNode } from 'react';
import { Button } from '../Button/Button';
import { Text } from '../Text/Text';
import { TextInput } from '../TextInput/TextInput';
import { Modal, type ModalProps } from './Modal';

const meta = {
  title: 'Components/Modal',
  component: Modal,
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
      <Text>We’ll refund your card within 5 days. You can’t undo this.</Text>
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
