import { test, expect } from '@playwright/test';
import path from 'path';

test.describe('Financial Dashboard E2E', () => {
  test('dashboard loads successfully', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Financial Command Center/);
    await expect(page.getByText('Net Delta')).toBeVisible();
    await expect(page.getByText('Recent Transactions')).toBeVisible();
  });

  test('upload button exists', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Import CSV' })).toBeVisible();
  });

  test('should upload csv and display transactions', async ({ page }) => {
    await page.goto('/');

    // Upload file
    const fileChooserPromise = page.waitForEvent('filechooser');
    // Ensure we click the button that triggers the file chooser.
    // The previous implementation had the input overlaying the button.
    // The new implementation has input inside button.
    // Playwright might click the center which hits the input.
    await page.getByText('Import CSV').click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles(path.join(__dirname, 'fixtures/test_bank_export.csv'));

    // Wait for the transactions to appear
    await expect(page.getByText('E2E Test Salary')).toBeVisible({ timeout: 10000 });
    await expect(page.getByText('E2E Test Rent')).toBeVisible();

    // Check amounts (formatting check)
    // 5000,00 -> $5,000.00
    // It appears in both summary card and table, so we use .first() or more specific locator
    await expect(page.getByText('$5,000.00').first()).toBeVisible();

    // We can also verify the transaction row specifically
    const row = page.getByRole('row', { name: /E2E Test Salary/ });
    await expect(row).toBeVisible();
    await expect(row).toContainText('$5,000.00');
  });
});
