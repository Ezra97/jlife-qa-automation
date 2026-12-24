
require('dotenv').config();

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  timeout: 500_000,
  testDir: './tests',

  fullyParallel: false,

  reporter: 'list',

  use: {
    baseURL: 'https://with-bugs.practicesoftwaretesting.com/',
    browserName: 'chromium',
    channel: 'chrome',
    headless: false,
    launchOptions: {
  slowMo: 4000,
},
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
});
