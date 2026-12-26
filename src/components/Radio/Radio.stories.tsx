import type { Meta, StoryObj } from '@storybook/react-vite';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Radio, RadioGroup } from './Radio';

const meta = {
  title: 'Components/Radio',
  component: RadioGroup,
  subcomponents: { Radio },
  parameters: {
    usage: {
      do: [
        'Put the options in an order people expect, such as cheapest first.',
        'Choose an option in advance only when it’s safe and right for most people.',
      ],
      dont: [
        'Don’t use it for a single yes or no setting. Use a Checkbox or Switch.',
        'Don’t use it when people can choose more than one. Use Checkboxes.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    label: 'Delivery speed',
    defaultValue: 'standard',
    disabled: false,
    children: (
      <>
        <Radio value="standard" label="Standard" />
        <Radio value="next-day" label="Next day" />
        <Radio value="collect" label="Collect from a shop" />
      </>
    ),
  },
  argTypes: {
    label: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean' },
    children: { control: false },
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHints: Story = {
  args: {
    hint: 'You can change this until your order ships.',
    children: (
      <>
        <Radio value="standard" label="Standard" hint="Free, 3 to 5 days" />
        <Radio value="next-day" label="Next day" hint="£5, order before 8pm" />
        <Radio value="collect" label="Collect from a shop" hint="Free, ready in 2 hours" />
      </>
    ),
  },
};

export const WithError: Story = {
  args: { defaultValue: undefined, error: 'Choose a delivery speed.' },
};

export const OneDisabled: Story = {
  args: {
    children: (
      <>
        <Radio value="standard" label="Standard" />
        <Radio value="next-day" label="Next day" hint="Not available for this address" disabled />
      </>
    ),
  },
};
