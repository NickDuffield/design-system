import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen } from 'storybook/test';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { MoreIcon } from '../../shared/icons';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';
import { Menu } from './Menu';

const meta = {
  title: 'Components/Menu',
  component: Menu,
  parameters: {
    usage: {
      do: [
        'Start each item with a verb, such as “Print receipt”.',
        'Put the most used actions first, and any that remove something last.',
      ],
      dont: [
        'Don’t hide the main action in it. Show that as a Button.',
        'Don’t use it for one or two actions when there’s room to show them as buttons.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    trigger: <Button variant="secondary">Order actions</Button>,
    align: 'start',
    items: [
      { label: 'Track parcel', onSelect: () => {} },
      { label: 'Print receipt', onSelect: () => {} },
      { label: 'Return items', onSelect: () => {}, disabled: true },
      { label: 'Cancel order', onSelect: () => {}, destructive: true },
    ],
  },
  argTypes: {
    trigger: { control: false },
    items: { control: 'object' },
    align: { control: 'inline-radio', options: ['start', 'end'] },
  },
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Press the button to open it, then use the arrow keys or type the first letter of an item. */
export const Default: Story = {};

export const FromIconButton: Story = {
  args: { trigger: <IconButton label="Order actions" icon={<MoreIcon />} />, align: 'end' },
};

export const DefaultOpen: Story = {
  ...Default,
  // Left out of the sidebar and docs, because it only checks accessibility while open.
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Order actions' }));
    await expect(await screen.findByRole('menu')).toBeVisible();
  },
};

export const FromIconButtonOpen: Story = {
  ...FromIconButton,
  // Left out of the sidebar and docs, because it only checks accessibility while open.
  tags: ['!dev', '!autodocs'],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Order actions' }));
    await expect(await screen.findByRole('menu')).toBeVisible();
  },
};
