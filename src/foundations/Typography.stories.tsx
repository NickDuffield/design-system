import type { Meta, StoryObj } from '@storybook/react-vite';
import { Heading } from '../components/Heading/Heading';
import { Link } from '../components/Link/Link';
import { readTokens } from './readTokens';
import './Typography.css';

const meta = {
  title: 'Foundations/Typography',
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      description: {
        component:
          'The text styles, built on a 16px base. Plain text gets the body style by itself. Use the Heading and Link components for headings and links, and the tokens for anything else.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const styleUses: Record<string, string> = {
  '--text-heading-xlarge': 'Page titles. Heading level 1.',
  '--text-heading-large': 'Main sections. Heading level 2.',
  '--text-heading-medium': 'Smaller sections. Heading level 3.',
  '--text-heading-small': 'Groups within a section. Heading level 4.',
  '--text-heading-xsmall': 'The smallest headings. Heading levels 5 and 6.',
  '--text-body-large': 'Introductions.',
  '--text-body': 'Everything people read, unless another style fits better. Plain text gets this by itself.',
  '--text-body-small': 'Supporting details, such as tooltips and breadcrumbs.',
  '--text-label': 'Field labels and table captions.',
  '--text-label-small': 'Badges and column headings.',
  '--text-button': 'Buttons, tabs and page numbers.',
  '--text-hint': 'Help under a field label.',
  '--text-error': 'What went wrong with a field.',
  '--text-message-title': 'The title of an alert.',
};

/** Turns `500 2.5rem / 1.25 system-ui` into sizes in pixels, at the browser's usual text size. */
function describe(value: string) {
  const parts = value.match(/^(\d+)\s+([\d.]+)rem\s*\/\s*([\d.]+)/);
  if (!parts) return value;
  const [weight, rem, lineHeight] = parts.slice(1).map(Number);
  const size = rem * 16;
  return `${size}px text, ${size * lineHeight}px line height, ${weight} weight`;
}

/** Every text style, with its size, line height and weight. */
export const TextStyles: Story = {
  name: 'Text styles',
  render: () => (
    <ul className="typography">
      {readTokens('--text-').map(({ name, value }) => (
        <li className="typography__row" key={name}>
          <p className="typography__sample" style={{ font: `var(${name})` }}>
            Your order is on its way
          </p>
          <p className="typography__small">
            <code>{name}</code>
          </p>
          <p className="typography__small typography__muted">
            {describe(value)}. {styleUses[name]}
          </p>
        </li>
      ))}
    </ul>
  ),
};

/** Heading, Link and plain text working together on a page. */
export const Example: Story = {
  render: () => (
    <article className="typography__article">
      <Heading level={1}>Returning an order</Heading>
      <p className="typography__large typography__muted">
        You have 30 days to send something back, and returns are free.
      </p>
      <p>
        Pack the item in its original box if you still have it. Then{' '}
        <Link href="#">print a returns label</Link> and stick it over the old one, so that the
        courier scans the right address.
      </p>
      <Heading level={2}>When you’ll get your money</Heading>
      <p>
        We’ll refund you within 5 days of your parcel reaching us. The money goes back to the card
        you paid with.
      </p>
      <Heading level={3}>If something arrived damaged</Heading>
      <p>
        <Link href="#">Send us a photo</Link> before you return it. We may be able to replace it
        straight away.
      </p>
      <p className="typography__small typography__muted">
        Gift cards and made-to-order items can’t be returned.
      </p>
    </article>
  ),
};
