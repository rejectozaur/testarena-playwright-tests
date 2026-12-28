import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

const testEnv = process.env.TEST_ENV ?? 'beta';
dotenv.config({ path: path.resolve(__dirname, `.env.${testEnv}`) });

// TO DO: !  install husky and gitleaks

export default defineConfig({
  // webServer: {
  //   command: "npm run start",
  //   url: "https://localhost:3000",
  //   reuseExistingServer: !process.env.CI,
  //   stdout: "ignore",
  //   stderr: "pipe",
  //   timeout: 20000,
  // },
  testDir: './tests',
  timeout: 25000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined, // more workers increase risk for CAPTCHA appearing in this app
  reporter: [['line'], ['html']],
  use: {
    // locale: 'en-US', // INFO: the app doesn't respect that
    headless: true,
    baseURL: process.env.BASE_URL,
    trace: 'retain-on-failure-and-retries',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],
});
