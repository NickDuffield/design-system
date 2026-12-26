import type { Meta, StoryObj } from '@storybook/react-vite';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { CloseIcon, MoreIcon, SearchIcon } from '../../shared/icons';
import { IconButton } from './IconButton';

const meta = {
  title: 'Components/Icon button',
  component: IconButton,
  parameters: {
    usage: {
      do: [
        'Write a label that says what the button does, such as “Search”, not what the icon looks like.',
        'Use the same icon for the same action everywhere.',
      ],
      dont: [
        'Don’t use it for the most important action on a page. Use a Button with words.',
        'Don’t place small ones close together, because they’re easy to press by mistake.',
      ],
    } satisfies UsageGuidance,
  },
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
