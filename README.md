# Design system

A small test design system built with React and Storybook. It has two components: a button and a text input.

## Where things are

- `src/tokens.css`: shared colours, font and corner radius
- `src/components`: a folder for each component, with its styles and Storybook examples
- `.storybook`: Storybook settings
- `.github/workflows/deploy-storybook.yml`: publishes the site when the `main` branch changes

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or later.

```
npm install
npm run storybook
```

Then open http://localhost:6006.
