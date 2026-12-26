import type { Meta, StoryObj } from '@storybook/react-vite';
import { MoreIcon } from '../../shared/icons';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';
import { Menu } from './Menu';

const meta = {
  title: 'Components/Menu',
  component: Menu,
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
