import type { Meta, StoryObj } from '@storybook/react-vite';
import { CloseIcon, MoreIcon, SearchIcon } from '../../shared/icons';
import { IconButton } from './IconButton';

const meta = {
  title: 'Components/Icon button',
  component: IconButton,
  args: {
    label: 'Search',
    icon: <SearchIcon />,
    variant: 'plain',
    size: 'medium',
    disabled: false,
  },
  argTypes: {
    label: { control: 'text' },
    icon: { control: false },
    variant: { control: 'inline-radio', options: ['plain', 'primary', 'secondary'] },
    size: { control: 'inline-radio', options: ['medium', 'small'] },
    disabled: { control: 'boolean', description: 'Stops the button being used.' },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Plain: Story = {
  args: { label: 'More actions', icon: <MoreIcon /> },
};

export const Primary: Story = {
  args: { variant: 'primary' },
};

export const Secondary: Story = {
  args: { variant: 'secondary' },
};

export const Small: Story = {
  args: { size: 'small', label: 'Close', icon: <CloseIcon /> },
};

export const Disabled: Story = {
  args: { variant: 'secondary', disabled: true },
};
