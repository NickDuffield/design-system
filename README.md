# Design system

A small test design system built with React and Storybook. It has one component: a button.

## Where things are

- `src/tokens.css`: shared colours, font and corner radius
- `src/components/Button`: the button, its styles and its Storybook examples
- `.storybook`: Storybook settings
- `.github/workflows/deploy-storybook.yml`: publishes the site when the `main` branch changes

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or later.

```
npm install
npm run storybook
```

Then open http://localhost:6006.
