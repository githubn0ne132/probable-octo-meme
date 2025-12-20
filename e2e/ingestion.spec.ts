import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const csvContent = `Date,Amount,Description
2023-10-01,-50.00,Grocery Store
2023-10-02,3000.00,Salary
2023-10-03,-1200.50,Rent
`;

const csvPath = path.join(__dirname, 'test-transactions.csv');

test.beforeAll(async ({ request }) => {
  fs.writeFileSync(csvPath, csvContent);
  // Reset DB
  await request.post('/api/test-reset');
});

test.afterAll(async () => {
  if (fs.existsSync(csvPath)) {
    fs.unlinkSync(csvPath);
  }
});

test('Ingestion flow: Upload CSV and verify transactions', async ({ page }) => {
  // Go to import page
  await page.goto('/import');

  // Upload file
  const fileInput = page.locator('input[type="file"]');
  await fileInput.setInputFiles(csvPath);

  // Click upload
  await page.getByRole('button', { name: 'Upload CSV' }).click();

  // Check for success message
  await expect(page.locator('text=Success! Imported 3 transactions')).toBeVisible();

  // Go to Budget page
  await page.goto('/budget');

  // Verify transactions exist in table
  await expect(page.getByRole('cell', { name: 'Grocery Store' })).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Salary', exact: true })).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Rent' })).toBeVisible();

  // Verify amounts
  await expect(page.getByRole('cell', { name: '-50,00 €' })).toBeVisible();
  await expect(page.getByRole('cell', { name: '3 000,00 €' })).toBeVisible();
});
