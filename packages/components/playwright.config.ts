import { expect } from '@playwright/test';
import { createConfig, matchers } from '@stencil/playwright';

// Add the Stencil matchers (toHaveReceivedEvent, ...) to Playwright's expect.
expect.extend(matchers);

// Stencil's default dev server address is 0.0.0.0, which Windows cannot connect to.
const baseURL = 'http://localhost:3333';

export default createConfig({
  use: { baseURL },
  testDir: 'src',
  testMatch: '**/*.e2e.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  workers: 4,
  reporter: process.env.CI ? [['list'], ['github']] : 'list',
  outputDir: 'test-results',
  webServer: {
    url: `${baseURL}/ping`,
    reuseExistingServer: false,
    // The first Stencil dev build takes a while.
    timeout: 300000,
  },
});
