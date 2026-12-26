import type { Meta, StoryObj } from '@storybook/react-vite';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { spaces } from '../../shared/layout';
import { Button } from '../Button/Button';
import { Card } from '../Card/Card';
import { Heading } from '../Heading/Heading';
import { TextInput } from '../TextInput/TextInput';
import { Stack } from './Stack';

const meta = {
  title: 'Components/Stack',
  component: Stack,
  parameters: {
    usage: {
      do: [
        'Use small gaps inside a group and larger gaps between groups.',
        'Make it a list when the items are a list, so that screen readers say how many there are.',
      ],
      dont: [
        'Don’t add margins to the things inside. Change the gap instead.',
        'Don’t use it for things that belong side by side. Use a Row or Grid.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    gap: 16,
    align: 'stretch',
    as: 'div',
    style: { width: 320, maxWidth: '100%' },
    children: (
      <>
        <TextInput label="Full name" />
        <TextInput label="Email address" type="email" />
        <Button>Save details</Button>
      </>
    ),
  },
  argTypes: {
    gap: { control: 'select', options: spaces },
    align: { control: 'inline-radio', options: ['stretch', 'start', 'center', 'end'] },
    as: { control: 'inline-radio', options: ['div', 'section', 'ul', 'ol'] },
    children: { control: false },
  },
} satisfies Meta<typeof Stack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Items keep their own width and sit on the left. */
export const AlignStart: Story = {
  args: { align: 'start' },
};

/** A small gap ties things together, and a larger one sets groups apart. */
export const Nested: Story = {
  args: {
    gap: 32,
    children: (
      <>
        <Stack gap={8}>
          <Heading level={2} size="small">
            Delivery address
          </Heading>
          <p>14 Mill Lane, Bristol</p>
        </Stack>
        <Stack gap={8}>
          <Heading level={2} size="small">
            Delivery date
          </Heading>
          <p>Tuesday, between 9am and 1pm</p>
        </Stack>
      </>
    ),
  },
};

/** Screen readers announce this as a list and say how many items it has. */
export const List: Story = {
  args: {
    as: 'ul',
    gap: 12,
    children: (
      <>
        <Card as="li" padding="small">
          Wool blanket
        </Card>
        <Card as="li" padding="small">
          Linen cushion
        </Card>
        <Card as="li" padding="small">
          Cotton throw
        </Card>
      </>
    ),
  },
};
