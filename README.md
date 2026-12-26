# Design system

A small test design system built with React and Storybook. It has these components:

- **Layout:** Stack, Row, Grid
- **Text:** Heading, Link
- **Actions:** Button, Icon button
- **Forms:** Text input, Textarea, Select, Checkbox, Radio, Switch, and a Field wrapper for custom controls
- **Feedback:** Alert, Toast, Badge, Spinner, Skeleton
- **Overlays:** Modal, Tooltip, Menu
- **Navigation and content:** Tabs, Breadcrumb, Pagination, Card, Avatar, Table

## Where things are

- `src/tokens.css`: the design tokens, which are the shared colours, spacing, type, shape, shadow, motion and layers
- `src/base.css`: the starting styles for every page, such as the body text
- `src/foundations`: the Storybook pages that show the tokens, text styles and icons
- `src/components`: a folder for each component, with its styles and Storybook examples
- `src/shared`: pieces that several components use, such as icons
- `.storybook`: Storybook settings
- `vitest.config.ts`: settings for the accessibility checks
- `.github/workflows/checks.yml`: runs the checks on every pull request and on `main`
- `.github/workflows/deploy-storybook.yml`: publishes the site when the `main` branch changes

## Using tokens

Components use tokens instead of raw values, such as `padding: 0 var(--space-12)`. For colour, use the `--color-` roles, not the `--palette-` colours, so that a component works in every theme.

Plain text gets the body style from `src/base.css`, so write it in a `p` or `span`. For headings and links, use the `Heading` and `Link` components. For any other text, use a whole text style. Some do one job, such as `font: var(--text-label)` for field labels and `font: var(--text-hint)` for help. The Typography page in Storybook lists them all. The base size is 16px.

The light theme is the default. Add `data-theme="dark"` to the `html` element for the dark one.

## Using icons

The icons come from [Lucide](https://lucide.dev/icons). Import them from `src/shared/icons`, such as `<SearchIcon />`. The Icons page in Storybook shows them all.

To add one, import it from `lucide-react` in `src/shared/icons.tsx`, name it after the job it does, and add it to the list in `src/foundations/Icons.stories.tsx`.

## Laying things out

Use the layout components for the space between things, so that components need no margins of their own.

- `Stack` puts things in a column, such as the fields in a form.
- `Row` puts things side by side, such as a group of buttons, and wraps them when they run out of room.
- `Grid` puts things in equal columns, such as a set of cards, and shows fewer columns on narrow screens.

Each one takes a `gap`, which is the number of a spacing token. For example, `<Stack gap={24}>` uses `--space-24`.

## Usage guidance

Each component's Docs page in Storybook has a short list of things to do and to avoid. It comes from `parameters.usage` in the component's stories file, such as `Button.stories.tsx`. Add it when you make a new component, and keep each point to a sentence or two.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or later.

```
npm install
npm run storybook
```

Then open http://localhost:6006.

## Check accessibility

```
npx playwright install chromium
npm test
```

You only need the first line once. It downloads the browser that the checks use.

`npm test` opens every story in the light and dark themes and fails if it finds an accessibility problem, such as low contrast or a missing label. New stories are included automatically. The same checks run on every pull request.

The checks only see what a story shows. If a component opens something, such as a menu, add a story that opens it in a `play` function, like `DefaultOpen` in `Menu.stories.tsx`. Automatic checks can't find every problem, so also try new components with a keyboard and a screen reader.
