import { expect, test } from '@playwright/test'

// A smoke test: a quick check that the most important things work at all.
test('home page shows the app name and the health status', async ({ page }) => {
  await page.goto('/')

  await expect(page).toHaveTitle('TableTap')
  await expect(page.getByRole('heading', { name: 'TableTap' })).toBeVisible()
  await expect(page.getByText('Server status: ok')).toBeVisible()
})
