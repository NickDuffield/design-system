import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Pagination, type PaginationProps } from './Pagination';

function Example({ page: startPage, ...props }: PaginationProps) {
  const [page, setPage] = useState(startPage);
  return <Pagination {...props} page={page} onChange={setPage} />;
}

const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  parameters: {
    usage: {
      do: [
        'Place it straight after the list it controls.',
        'Take people back to the top of the list when the page changes.',
      ],
      dont: [
        'Don’t show it when there’s only one page.',
        'Don’t use it for the steps of a task. Use Back and Continue buttons.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    page: 1,
    pageCount: 5,
    onChange: () => {},
  },
  argTypes: {
    page: { control: { type: 'number', min: 1 } },
    pageCount: { control: { type: 'number', min: 1 } },
    onChange: { control: false },
  },
  render: (args) => <Example key={args.page} {...args} />,
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** With more than seven pages, it leaves out those far from the current one. */
export const ManyPages: Story = {
  args: { page: 10, pageCount: 20 },
};
