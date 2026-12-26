import type { Meta, StoryObj } from '@storybook/react-vite';
import { Select } from './Select';

const meta = {
  title: 'Components/Select',
  component: Select,
  args: {
    label: 'Country',
    disabled: false,
    defaultValue: '',
    children: (
      <>
        <option value="" disabled>
          Choose a country
        </option>
        <option>Denmark</option>
        <option>France</option>
        <option>Germany</option>
        <option>Ireland</option>
        <option>Netherlands</option>
        <option>Spain</option>
        <option>United Kingdom</option>
      </>
    ),
  },
  argTypes: {
    label: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean', description: 'Stops the field being used.' },
    children: { control: false },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHint: Story = {
  args: { hint: 'This changes the delivery options we show.' },
};

export const WithError: Story = {
  args: { error: 'Choose the country we’re delivering to.' },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'Ireland' },
};
