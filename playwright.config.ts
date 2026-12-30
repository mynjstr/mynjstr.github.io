import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4387';
export default defineConfig({
  testDir: './tests',
  workers: 1,
  use: { baseURL, channel: 'chrome', trace: 'retain-on-failure' },
  globalSetup: './tests/server.ts',
});
