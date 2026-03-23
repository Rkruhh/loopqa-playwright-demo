import { test, expect } from '@playwright/test';

test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load successfully with correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/LoopQA/i);
  });

  test('should display the hero heading', async ({ page }) => {
    const heading = page.getByRole('heading', { name: /AI-Powered QA Engineers/i });
    await expect(heading).toBeVisible();
  });

  test('should have a Get Started call-to-action', async ({ page }) => {
    const cta = page.getByRole('link', { name: /Get Started/i }).first();
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute('href', /getting-started/);
  });

  test('should display feature cards', async ({ page }) => {
    const playwright = page.getByRole('heading', { name: /AI-Accelerated Playwright/i });
    const testData = page.getByRole('heading', { name: /Smart Test Data Generation/i });
    await expect(playwright).toBeVisible();
    await expect(testData).toBeVisible();
  });

  test('should show the pricing section', async ({ page }) => {
    const pricing = page.getByText(/Embed Expert QA Engineers/i);
    await expect(pricing).toBeVisible();
  });
});
