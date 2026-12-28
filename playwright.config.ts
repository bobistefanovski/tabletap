import { defineConfig, devices } from '@playwright/test'

// Not 3000, so the tests also work while `yarn dev` is running.
const PORT = 3100
const baseURL = `http://localhost:${PORT}`

// GitHub Actions sets CI to true.
const isCI = Boolean(process.env.CI)

export default defineConfig({
  testDir: './e2e',
  // Fail in CI if somebody forgot a `test.only`, which skips all the other tests.
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  reporter: isCI ? 'github' : 'list',
  use: {
    // Lets the tests write page.goto('/') instead of the full address.
    baseURL,
    // Records what happened when a test is retried. Open it with `yarn playwright show-trace <file>`.
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // Builds and starts the app before the tests, and stops it afterwards. This is the production build,
  // so we test what the users get.
  webServer: {
    command: `yarn build && yarn start --port ${PORT}`,
    url: baseURL,
    timeout: 180_000,
    reuseExistingServer: false,
  },
})
