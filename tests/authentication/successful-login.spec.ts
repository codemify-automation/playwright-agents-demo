// spec: specs/codemify-store-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('Successful login with standard user', async ({ page }) => {
    // 1. Navigate to the application login page
    await page.goto('https://codemify-demo-app.vercel.app/demo-app');

    // 2. Enter 'standard_user' in the Username field
    await page.locator('[data-test="username"]').fill('standard_user');

    // 3. Enter 'my_secret_code' in the Password field
    await page.locator('[data-test="password"]').fill('my_secret_code');

    // 4. Click the Login button
    await page.locator('[data-test="login-button"]').click();

    // Verify user is redirected to the Products page
    await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();

    // Verify Navigation bar displays Products, Cart, and Logout buttons
    await expect(page.getByRole('button', { name: 'Products' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();

    // Verify product list is visible with multiple items
    await expect(page.getByText('6 items')).toBeVisible();
  });
});
