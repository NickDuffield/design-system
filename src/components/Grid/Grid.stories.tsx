import type { Meta, StoryObj } from '@storybook/react-vite';
import { spaces } from '../../shared/layout';
import { Card } from '../Card/Card';
import { Heading } from '../Heading/Heading';
import { TextInput } from '../TextInput/TextInput';
import { Grid } from './Grid';

const products = [
  { name: 'Wool blanket', detail: 'Warm and heavy, for winter nights.' },
  { name: 'Linen cushion', detail: 'Washable cover, in four colours.' },
  { name: 'Cotton throw', detail: 'Light enough for summer.' },
  { name: 'Velvet curtains', detail: 'Lined to block out the light.' },
  { name: 'Bath towels', detail: 'A set of two.' },
  { name: 'Bed linen', detail: 'A duvet cover and two pillowcases.' },
];

const meta = {
  title: 'Components/Grid',
  component: Grid,
  parameters: { layout: 'padded' },
  args: {
    gap: 16,
    minColumnWidth: 240,
    as: 'ul',
    children: products.map(({ name, detail }) => (
      <Card as="li" key={name}>
        <Heading level={2} size="small">
          {name}
        </Heading>
        <p>{detail}</p>
      </Card>
    )),
  },
  argTypes: {
    gap: { control: 'select', options: spaces },
    columns: { control: { type: 'number', min: 1, max: 12 } },
    minColumnWidth: { control: { type: 'number', min: 80, step: 20 } },
    as: { control: 'inline-radio', options: ['div', 'section', 'ul', 'ol'] },
    children: { control: false },
  },
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Fits as many columns as there is room for. Resize the window to see it change. */
export const Default: Story = {};

/** Never shows more than two columns, however wide the screen is. */
export const TwoColumns: Story = {
  args: { columns: 2 },
};

/** Short fields side by side, which stack on a phone. */
export const FormFields: Story = {
  args: {
    as: 'div',
    columns: 2,
    minColumnWidth: 200,
    style: { maxWidth: 560 },
    children: (
      <>
        <TextInput label="First name" />
        <TextInput label="Last name" />
        <TextInput label="Town or city" />
        <TextInput label="Postcode" />
      </>
    ),
  },
};
