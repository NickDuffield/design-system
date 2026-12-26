import type { Meta, StoryObj } from '@storybook/react-vite';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Heading } from '../Heading/Heading';
import { Card } from './Card';

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    usage: {
      do: [
        'Keep each card to one subject, such as a single order.',
        'Give cards in a set the same layout, so that they’re easy to scan.',
      ],
      dont: [
        'Don’t put a card inside another card. Use space or a Heading to separate things.',
        'Don’t make the whole card a button. Put a Button or Link inside it.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    raised: false,
    padding: 'medium',
    as: 'article',
    style: { width: 320, maxWidth: '100%' },
    children: (
      <>
        <Badge tone="info">In transit</Badge>
        <Heading level={3} size="small">
          Wool blanket
        </Heading>
        <p style={{ color: 'var(--color-text-muted)' }}>Arriving on Tuesday between 9am and 1pm.</p>
        <Button variant="secondary">Track parcel</Button>
      </>
    ),
  },
  argTypes: {
    raised: { control: 'boolean' },
    padding: { control: 'inline-radio', options: ['medium', 'small'] },
    as: { control: 'inline-radio', options: ['div', 'section', 'article', 'li'] },
    children: { control: false },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Raised: Story = {
  args: { raised: true },
};

export const SmallPadding: Story = {
  args: { padding: 'small' },
};
