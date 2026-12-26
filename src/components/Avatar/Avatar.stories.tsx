import type { Meta, StoryObj } from '@storybook/react-vite';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Avatar } from './Avatar';

/** A drawing that stands in for a photo, so that the example needs no download. */
const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#9ad8d0" d="M0 0h64v64H0z"/><circle cx="32" cy="25" r="12" fill="#115e59"/><path fill="#115e59" d="M8 64a24 24 0 0 1 48 0z"/></svg>',
)}`;

const meta = {
  title: 'Components/Avatar',
  component: Avatar,
  parameters: {
    usage: {
      do: [
        'Make it decorative when the person’s name is written beside it, so that screen readers don’t say the name twice.',
        'Use one size throughout a list.',
      ],
      dont: [
        'Don’t rely on initials alone to tell people apart, because two people can share them.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    name: 'Amara Osei',
    size: 'medium',
    decorative: false,
  },
  argTypes: {
    name: { control: 'text' },
    src: { control: 'text' },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    decorative: { control: 'boolean' },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Initials: Story = {};

export const Photo: Story = {
  args: { src: picture },
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: ({ name }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-12)' }}>
      <Avatar name={name} size="small" />
      <Avatar name={name} size="medium" />
      <Avatar name={name} size="large" />
    </div>
  ),
};

/** The name is already there to read, so the avatar is decorative. */
export const WithName: Story = {
  args: { decorative: true, size: 'small' },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)' }}>
      <Avatar {...args} />
      <span>{args.name}</span>
    </div>
  ),
};
