import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen } from 'storybook/test';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Button } from '../Button/Button';
import { Toast, ToastProvider, useToast } from './Toast';

const meta = {
  title: 'Components/Toast',
  component: Toast,
  parameters: {
    usage: {
      do: [
        'Say what happened in a few words, such as “Address saved”.',
        'Use it for things people can safely miss.',
      ],
      dont: [
        'Don’t use it for a mistake in a form. Show the error on the field.',
        'Don’t show several for one action.',
        'Don’t use it when the result is already clear on the page.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    tone: 'success',
    children: 'Address saved',
    onDismiss: () => {},
  },
  argTypes: {
    tone: { control: 'inline-radio', options: ['info', 'success', 'warning', 'error'] },
    children: { control: 'text' },
    onDismiss: { control: false },
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Tones: Story = {
  parameters: { controls: { disable: true } },
  render: ({ onDismiss }) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, auto)', gap: 'var(--space-8)' }}>
      <Toast tone="info" onDismiss={onDismiss}>
        A new version is available
      </Toast>
      <Toast tone="success" onDismiss={onDismiss}>
        Address saved
      </Toast>
      <Toast tone="warning" onDismiss={onDismiss}>
        You’re offline, so changes will save later
      </Toast>
      <Toast tone="error" onDismiss={onDismiss}>
        We couldn’t save your address
      </Toast>
    </div>
  ),
};

function Triggers() {
  const showToast = useToast();
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-8)' }}>
      <Button onClick={() => showToast('Address saved')}>Save address</Button>
      <Button
        variant="secondary"
        onClick={() => showToast('We couldn’t save your address', { tone: 'error' })}
      >
        Fail to save
      </Button>
    </div>
  );
}

/** Press a button to show a toast in the corner. The error one stays until you close it. */
export const Live: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <ToastProvider>
      <Triggers />
    </ToastProvider>
  ),
};

export const LiveShowing: Story = {
  ...Live,
  // Left out of the sidebar and docs, because it only checks accessibility while open.
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save address' }));
    await userEvent.click(canvas.getByRole('button', { name: 'Fail to save' }));
    await expect(await screen.findByText('Address saved')).toBeVisible();
    await expect(await screen.findByText('We couldn’t save your address')).toBeVisible();
  },
};
