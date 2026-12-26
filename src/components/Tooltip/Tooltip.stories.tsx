import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen } from 'storybook/test';
import { SearchIcon } from '../../shared/icons';
import { Button } from '../Button/Button';
import { IconButton } from '../IconButton/IconButton';
import { Tooltip } from './Tooltip';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  args: {
    text: 'Saves a copy to your account',
    side: 'top',
    children: <Button variant="secondary">Save for later</Button>,
  },
  argTypes: {
    text: { control: 'text' },
    side: { control: 'inline-radio', options: ['top', 'bottom'] },
    children: { control: false },
  },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Point at the button, or press Tab to reach it. */
export const Default: Story = {};

export const Below: Story = {
  args: { side: 'bottom' },
};

export const OnIconButton: Story = {
  args: {
    text: 'Search by name or order number',
    children: <IconButton label="Search" icon={<SearchIcon />} variant="secondary" />,
  },
};

export const DefaultOpen: Story = {
  ...Default,
  // Left out of the sidebar and docs, because it only checks accessibility while open.
  tags: ['!dev', '!autodocs'],
  play: async ({ userEvent }) => {
    await userEvent.tab();
    await expect(await screen.findByRole('tooltip')).toBeVisible();
  },
};
