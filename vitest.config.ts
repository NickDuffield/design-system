import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

/** Opens every story in a real browser, once in each theme, and checks its accessibility. */
export default defineConfig({
  test: {
    projects: ['light', 'dark'].map((theme) => ({
      extends: true,
      plugins: [storybookTest({ initialGlobals: { theme } })],
      test: {
        name: theme,
        browser: {
          enabled: true,
          headless: true,
          // Without motion, nothing is half faded in when its contrast is measured.
          provider: playwright({ contextOptions: { reducedMotion: 'reduce' } }),
          instances: [{ browser: 'chromium' }],
        },
      },
    })),
  },
});
