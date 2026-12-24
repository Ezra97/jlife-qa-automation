
require('dotenv').config();

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  timeout: 400_000,
  testDir: './tests',

  fullyParallel: false,

  reporter: 'list',

  use: {
    baseURL: 'https://with-bugs.practicesoftwaretesting.com/',
    browserName: 'chromium',
    channel: 'chrome',
    headless: false,
    launchOptions: {
  slowMo: 2000,
},
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
});
