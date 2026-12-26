import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import type { UsageGuidance } from '../../../.storybook/Usage';
import { Checkbox } from './Checkbox';

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  parameters: {
    usage: {
      do: [
        'Write the label so that it’s clear what ticking the box means.',
        'When several boxes answer one question, group them in a fieldset with the question as its legend.',
      ],
      dont: [
        'Don’t use it when only one answer is allowed. Use a Radio group.',
        'Don’t tick a box for people when it signs them up or costs them money.',
        'Don’t write labels with “not” in them, because they’re easy to misread.',
      ],
    } satisfies UsageGuidance,
  },
  args: {
    label: 'Email me about my order',
    disabled: false,
  },
  argTypes: {
    label: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean', description: 'Stops the box being used.' },
    indeterminate: { control: 'boolean' },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Checked: Story = {
  args: { defaultChecked: true },
};

export const WithHint: Story = {
  args: { hint: 'We’ll only write when something changes.' },
};

export const WithError: Story = {
  args: {
    label: 'I agree to the terms',
    error: 'Agree to the terms to place your order.',
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultChecked: true },
};

const toppings = ['Mushrooms', 'Olives', 'Peppers'];

function GroupExample() {
  const [chosen, setChosen] = useState(['Olives']);

  return (
    <div>
      <Checkbox
        label="All toppings"
        checked={chosen.length === toppings.length}
        indeterminate={chosen.length > 0 && chosen.length < toppings.length}
        onChange={(event) => setChosen(event.target.checked ? toppings : [])}
      />
      <div style={{ paddingInlineStart: 'var(--space-32)' }}>
        {toppings.map((topping) => (
          <Checkbox
            key={topping}
            label={topping}
            checked={chosen.includes(topping)}
            onChange={(event) =>
              setChosen(
                event.target.checked
                  ? [...chosen, topping]
                  : chosen.filter((other) => other !== topping),
              )
            }
          />
        ))}
      </div>
    </div>
  );
}

/** The top box shows a dash when only some of the others are ticked. */
export const PartlyChecked: Story = {
  parameters: { controls: { disable: true } },
  render: () => <GroupExample />,
};
