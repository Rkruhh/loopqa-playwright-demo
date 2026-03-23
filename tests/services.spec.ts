import { test, expect } from '@playwright/test';

test.describe('Playwright Guide Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/guides/playwright');
  });

  test('should load the guide page', async ({ page }) => {
    await expect(page).toHaveURL(/guides\/playwright/);
  });

  test('should display the main heading', async ({ page }) => {
    const heading = page.getByRole('heading', { name: /Unlock AI-Powered Playwright Testing/i });
    await expect(heading).toBeVisible();
  });

  test('should have a lead generation form', async ({ page }) => {
    const form = page.locator('form');
    await expect(form.first()).toBeVisible();
  });

  test('should display guide benefit sections', async ({ page }) => {
    const browserless = page.getByText(/Browserless E2E Automation/i);
    const apiTests = page.getByText(/API Tests from Swagger/i);
    await expect(browserless).toBeVisible();
    await expect(apiTests).toBeVisible();
  });

  test('should have a download call-to-action button', async ({ page }) => {
    const downloadBtn = page.getByRole('button', { name: /Download Now/i });
    await expect(downloadBtn).toBeVisible();
  });
});
