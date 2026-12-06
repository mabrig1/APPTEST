// Serves public/ locally and runs the Chidex browser tests on desktop and phone sizes.
import {defineConfig, devices} from '@playwright/test';
export default defineConfig({
  testDir: '.',
  use: {baseURL: 'http://localhost:8788'},
  webServer: {command: 'python3 -m http.server 8788 -d public', cwd: '../..', url: 'http://localhost:8788/chidex/', reuseExistingServer: true, stdout: 'ignore', stderr: 'ignore'},
  projects: [
    {name: 'desktop', use: {...devices['Desktop Chrome'], channel: 'chrome', launchOptions: {chromiumSandbox: false}}},
    {name: 'phone', use: {...devices['Pixel 7'], channel: 'chrome', launchOptions: {chromiumSandbox: false}}}
  ]
});
