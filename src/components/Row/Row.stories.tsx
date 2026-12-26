import type { Meta, StoryObj } from '@storybook/react-vite';
import { spaces } from '../../shared/layout';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Heading } from '../Heading/Heading';
import { Row } from './Row';

const meta = {
  title: 'Components/Row',
  component: Row,
  parameters: { layout: 'padded' },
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
