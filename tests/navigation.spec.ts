import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should have links in the page header area', async ({ page }) => {
    const headerLinks = page.locator('header a, nav a');
    const count = await headerLinks.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should have a Get Started link that navigates correctly', async ({ page }) => {
    const getStarted = page.getByRole('link', { name: /Get Started/i }).first();
    await expect(getStarted).toBeVisible();
    await getStarted.click();
    await expect(page).toHaveURL(/getting-started/);
  });

  test('should have Learn More links to guide pages', async ({ page }) => {
    const learnMore = page.getByRole('link', { name: /Learn more/i }).first();
    await expect(learnMore).toBeVisible();
    await expect(learnMore).toHaveAttribute('href', /guides/);
  });

  test('should have a link to case studies', async ({ page }) => {
    const caseStudies = page.getByRole('link', { name: /Case Studies/i }).first();
    await expect(caseStudies).toBeVisible();
    await expect(caseStudies).toHaveAttribute('href', /case-studies/);
  });
});
