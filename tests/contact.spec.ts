import { test, expect } from '@playwright/test';

test.describe('Getting Started Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/getting-started');
  });

  test('should load the getting started page', async ({ page }) => {
    await expect(page).toHaveURL(/getting-started/);
    await expect(page).toHaveTitle(/Get Started/i);
  });

  test('should display the page heading', async ({ page }) => {
    const heading = page.getByRole('heading', { name: /Ready to Elevate Your QA/i });
    await expect(heading).toBeVisible();
  });

  test('should display the consultation form', async ({ page }) => {
    const form = page.locator('form');
    await expect(form.first()).toBeVisible();
  });

  test('should have name and email input fields', async ({ page }) => {
    const nameField = page.getByLabel(/Full Name/i);
    const emailField = page.getByLabel(/Email Address/i);

    await expect(nameField).toBeVisible();
    await expect(emailField).toBeVisible();
  });

  test('should accept user input in form fields', async ({ page }) => {
    const nameField = page.getByLabel(/Full Name/i);
    const emailField = page.getByLabel(/Email Address/i);

    await nameField.fill('Jane Doe');
    await emailField.fill('jane@example.com');

    await expect(nameField).toHaveValue('Jane Doe');
    await expect(emailField).toHaveValue('jane@example.com');
  });
});
