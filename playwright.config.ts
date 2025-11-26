import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 120000, 
  expect: {
    timeout: 30000 
  },
  use: {
    actionTimeout: 30000, 
    navigationTimeout: 30000, 
    baseURL: 'https://login.salesforce.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});