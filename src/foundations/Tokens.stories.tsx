import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties, ReactNode } from 'react';
import { readTokens, type Token } from './readTokens';
import './Tokens.css';

const meta = {
  title: 'Foundations/Tokens',
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      description: {
        component:
          'The shared values every component is built from. These pages read `src/tokens.css` directly, so they always show the current values. Use the theme button in the toolbar to see light and dark.',
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const colourUses: Record<string, string> = {
  '--color-background': 'The page itself.',
  '--color-surface': 'Things that sit on the page, such as fields.',
  '--color-text': 'Main text.',
  '--color-text-muted': 'Supporting text, such as hints.',
  '--color-border': 'Edges of fields and other controls.',
  '--color-action': 'Buttons and anything people can act on.',
  '--color-action-hover': 'The action colour under a pointer.',
  '--color-on-action': 'Text on top of the action colour.',
  '--color-action-subtle': 'A light fill behind secondary actions.',
  '--color-focus': 'The outline around the focused control.',
  '--color-error': 'Error messages and invalid fields.',
};

const layerUses: Record<string, string> = {
  '--layer-dropdown': 'Menus and select lists.',
  '--layer-modal': 'Modals and the backdrop behind them.',
  '--layer-toast': 'Short messages that appear over everything else.',
  '--layer-tooltip': 'Tooltips, always on top.',
};

/** Lists every token whose name starts with one of the prefixes. */
function TokenList({
  prefixes,
  uses = {},
  preview,
}: {
  prefixes: string[];
  uses?: Record<string, string>;
  preview?: (token: Token) => ReactNode;
}) {
  return (
    <ul className="tokens">
      {readTokens(...prefixes).map((token) => (
        <li className="tokens__row" key={token.name}>
          {preview && <div className="tokens__preview">{preview(token)}</div>}
          <div>
            <code className="tokens__name">{token.name}</code>
            {uses[token.name] && <p className="tokens__use">{uses[token.name]}</p>}
          </div>
          <span className="tokens__value">{token.value}</span>
        </li>
      ))}
    </ul>
  );
}

const swatch = (token: Token) => (
  <span className="tokens__swatch" style={{ background: `var(${token.name})` }} />
);

const sample = (style: CSSProperties) => (
  <span className="tokens__sample" style={style}>
    Save changes
  </span>
);

/** What each colour is for. Components use these, never the palette. */
export const Colours: Story = {
  render: () => <TokenList prefixes={['--color-']} uses={colourUses} preview={swatch} />,
};

/** The raw colours that the roles above are chosen from. */
export const Palette: Story = {
  render: () => <TokenList prefixes={['--palette-']} preview={swatch} />,
};

/** Gaps and padding. The number in the name is the size in pixels. */
export const Spacing: Story = {
  render: () => (
    <TokenList
      prefixes={['--space-']}
      preview={(token) => (
        <span className="tokens__bar" style={{ width: `var(${token.name})` }} />
      )}
    />
  ),
};

/** The type values the current components use. The full type scale comes with the typography stage. */
export const Type: Story = {
  render: () => (
    <TokenList
      prefixes={['--font-', '--line-height-']}
      preview={({ name }) => {
        if (name.startsWith('--font-size-')) return sample({ fontSize: `var(${name})` });
        if (name.startsWith('--font-weight-')) return sample({ fontWeight: `var(${name})` });
        if (name.startsWith('--font-family-')) return sample({ fontFamily: `var(${name})` });
        return null;
      }}
    />
  ),
};

/** Corner radius, borders, control sizes, the focus outline and the disabled state. */
export const ShapeAndState: Story = {
  name: 'Shape and state',
  render: () => (
    <TokenList prefixes={['--radius-', '--border-', '--size-', '--focus-', '--opacity-']} />
  ),
};

/** How far something sits above the page. No component uses these yet. */
export const Shadow: Story = {
  render: () => (
    <TokenList
      prefixes={['--shadow-']}
      preview={(token) => (
        <span className="tokens__card" style={{ boxShadow: `var(${token.name})` }} />
      )}
    />
  ),
};

/** How long changes take and how they ease. No component uses these yet. */
export const Motion: Story = {
  render: () => <TokenList prefixes={['--duration-', '--easing-']} />,
};

/** What sits on top when things overlap. Higher numbers win. No component uses these yet. */
export const Layers: Story = {
  render: () => <TokenList prefixes={['--layer-']} uses={layerUses} />,
};
