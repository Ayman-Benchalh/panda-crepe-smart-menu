import { defineConfig } from '@playwright/test';

const localChromium = process.env.PANDA_CHROMIUM;
export default defineConfig({
  testDir: 'tests',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  workers: 2,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { trace: 'retain-on-failure' },
  projects: localChromium ? [
    { name: 'chromium', use: { browserName: 'chromium', launchOptions: { executablePath: localChromium } } },
  ] : [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
  webServer: [
    { command: 'npm run dev -- --port 3010 --bypass-lock', url: 'http://localhost:3010/tests/fixture.html' },
    ...(process.env.PANDA_DOCKER ? [] : [{ command: 'npm run preview -- --port 3011 --strictPort --bypass-lock', url: 'http://localhost:3011' }]),
  ],
});
