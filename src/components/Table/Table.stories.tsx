import type { Meta, StoryObj } from '@storybook/react-vite';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Badge, type BadgeProps } from '../Badge/Badge';
import { Table } from './Table';

interface Order {
  number: string;
  date: string;
  status: string;
  tone: BadgeProps['tone'];
  total: string;
}

const orders: Order[] = [
  { number: '10482', date: '14 March 2026', status: 'In transit', tone: 'info', total: '£64.00' },
  { number: '10397', date: '2 March 2026', status: 'Delivered', tone: 'success', total: '£128.50' },
  { number: '10311', date: '19 February 2026', status: 'Cancelled', tone: 'error', total: '£9.99' },
];

const meta = {
  title: 'Components/Table',
  component: Table<Order>,
  parameters: {
    layout: 'padded',
    usage: {
      do: [
        'Put what identifies each row in the first column, such as the order number.',
        'Line numbers up on the right, so that they’re easy to compare.',
      ],
      dont: [
        'Don’t use it to lay out a page. Use a Grid.',
        'Don’t add columns that people don’t need, because it scrolls sideways on small screens.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    caption: 'Your orders',
    hideCaption: false,
    rows: orders,
    getRowKey: (order) => order.number,
    columns: [
      { id: 'number', header: 'Order', cell: (order) => order.number },
      { id: 'date', header: 'Date', cell: (order) => order.date },
      {
        id: 'status',
        header: 'Status',
        cell: (order) => <Badge tone={order.tone}>{order.status}</Badge>,
      },
      { id: 'total', header: 'Total', align: 'end', cell: (order) => order.total },
    ],
  },
  argTypes: {
    caption: { control: 'text' },
    hideCaption: { control: 'boolean' },
    columns: { control: false },
    rows: { control: 'object' },
    getRowKey: { control: false },
  },
} satisfies Meta<typeof Table<Order>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const HiddenCaption: Story = {
  args: { hideCaption: true },
};
