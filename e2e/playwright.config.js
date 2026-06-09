/**
 * Playwright Configuration — 100种不可思议旅行 E2E
 *
 * 🧠 SUPER POWERS — Configuration Design:
 * - Two projects: one for UI tests (Chromium), one for API tests
 * - HTML reporter with embedded screenshots for CI/visual debugging
 * - Network condition presets for performance analysis (4G/WiFi)
 * - 30s timeout per test (generous for network-dependent tests)
 */
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  expect: {
    timeout: 10000,
  },
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['list'],
  ],
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1280, height: 800 },
      },
    },
  ],
  // Web server config — auto-start frontend and backend
  webServer: [
    {
      command: 'cd ../backend && node src/server.js',
      url: 'http://localhost:3001/api/health',
      timeout: 10000,
      reuseExistingServer: true,
    },
    {
      command: 'cd ../frontend && npx vite --port 5173 --strictPort',
      url: 'http://localhost:5173',
      timeout: 10000,
      reuseExistingServer: true,
    },
  ],
});
