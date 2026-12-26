import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Heading } from '../Heading/Heading';
import { Text } from '../Text/Text';
import { Card } from './Card';

const meta = {
  title: 'Components/Card',
  component: Card,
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
        <Text tone="muted">Arriving on Tuesday between 9am and 1pm.</Text>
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
