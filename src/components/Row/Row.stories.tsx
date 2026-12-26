import type { Meta, StoryObj } from '@storybook/react-vite';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { spaces } from '../../shared/layout';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Heading } from '../Heading/Heading';
import { Row } from './Row';

const meta = {
  title: 'Components/Row',
  component: Row,
  parameters: {
    layout: 'padded',
    usage: {
      do: [
        'Use it for a few related things, such as buttons or badges.',
        'Check how it looks on a phone, where items move onto new lines.',
      ],
      dont: [
        'Don’t use it for page columns that must line up. Use a Grid.',
        'Don’t add margins to the things inside. Change the gap instead.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    gap: 12,
    align: 'center',
    justify: 'start',
    as: 'div',
    children: (
      <>
        <Button>Save changes</Button>
        <Button variant="secondary">Cancel</Button>
      </>
    ),
  },
  argTypes: {
    gap: { control: 'select', options: spaces },
    align: { control: 'inline-radio', options: ['start', 'center', 'end', 'baseline'] },
    justify: { control: 'inline-radio', options: ['start', 'center', 'end', 'between'] },
    as: { control: 'inline-radio', options: ['div', 'section', 'ul', 'ol'] },
    children: { control: false },
  },
} satisfies Meta<typeof Row>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Pushes the title and the action to opposite edges. */
export const Between: Story = {
  args: {
    justify: 'between',
    children: (
      <>
        <Heading level={2}>Your orders</Heading>
        <Button variant="secondary">Download all</Button>
      </>
    ),
  },
};

/** Items move to a new line when they run out of room, with the same gap between lines. */
export const Wrapping: Story = {
  args: {
    as: 'ul',
    gap: 8,
    style: { maxWidth: 280 },
    children: ['Blankets', 'Cushions', 'Throws', 'Curtains', 'Bed linen', 'Towels'].map((name) => (
      <li key={name}>
        <Badge>{name}</Badge>
      </li>
    )),
  },
};
