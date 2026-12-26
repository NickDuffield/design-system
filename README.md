# Design system

A small test design system built with React and Storybook. It has these components:

- **Text:** Heading, Text, Link
- **Actions:** Button, Icon button
- **Forms:** Text input, Textarea, Select, Checkbox, Radio, Switch, and a Field wrapper for custom controls
- **Feedback:** Alert, Toast, Badge, Spinner, Skeleton
- **Overlays:** Modal, Tooltip, Menu
- **Navigation and content:** Tabs, Breadcrumb, Pagination, Card, Avatar, Table

## Where things are

- `src/tokens.css`: the design tokens, which are the shared colours, spacing, type, shape, shadow, motion and layers
- `src/foundations`: the Storybook pages that show the tokens and text styles
- `src/components`: a folder for each component, with its styles and Storybook examples
- `src/shared`: pieces that several components use, such as icons
- `.storybook`: Storybook settings
- `.github/workflows/deploy-storybook.yml`: publishes the site when the `main` branch changes

## Using tokens

Components use tokens instead of raw values, such as `padding: 0 var(--space-12)`. For colour, use the `--color-` roles, not the `--palette-` colours, so that a component works in every theme.

For text, use the `Heading`, `Text` and `Link` components. Inside another component's styles, use a whole text style, such as `font: var(--text-body)`. The base size is 16px.

The light theme is the default. Add `data-theme="dark"` to the `html` element for the dark one.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or later.

```
npm install
npm run storybook
```

Then open http://localhost:6006.
