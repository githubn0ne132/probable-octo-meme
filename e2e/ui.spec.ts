import { test, expect } from '@playwright/test';

test('UI Verification: Dashboard stats update', async ({ page }) => {
  await page.goto('/');

  // Check titles
  await expect(page.locator('h3:has-text("In vs Out")')).toBeVisible();
  await expect(page.locator('h3:has-text("Expenses by Category")')).toBeVisible();

  // Check if charts are rendered (canvas exists)
  await expect(page.locator('canvas').first()).toBeVisible();

  // Navigate to Budget
  await page.getByRole('link', { name: 'Budget & Transactions' }).click();
  await page.waitForURL('**/budget');
  await expect(page.url()).toContain('/budget');

  // Navigate to Import
  await page.getByRole('link', { name: 'Import Data' }).click();
  await page.waitForURL('**/import');
  await expect(page.url()).toContain('/import');
});
