import type { Meta, StoryObj } from '@storybook/react-vite';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Link } from './Link';

const meta = {
  title: 'Components/Link',
  component: Link,
  parameters: {
    usage: {
      do: [
        'Write link text that makes sense by itself, such as “Track your order”.',
        'Tell people in the text if it opens a new tab or downloads a file.',
      ],
      dont: [
        'Don’t write “click here” or “read more”, because they don’t say where the link goes.',
        'Don’t link a whole paragraph. Link the few words that matter.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    children: 'Track your order',
    href: '#',
  },
  argTypes: {
    children: { control: 'text', description: 'The link text. Say where it goes.' },
    href: { control: 'text' },
  },
  render: (args) => (
    <p>
      <Link {...args} />
    </p>
  ),
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InSentence: Story = {
  args: { children: 'change your delivery address' },
  render: (args) => (
    <p>
      You can <Link {...args} /> until your order ships.
    </p>
  ),
};

/** The link shrinks to match small text. */
export const InSmallText: Story = {
  args: { children: 'returns policy' },
  render: (args) => (
    <p style={{ color: 'var(--color-text-muted)', font: 'var(--text-body-small)' }}>
      Read our <Link {...args} /> before you send anything back.
    </p>
  ),
};
