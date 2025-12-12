// spec: specs/codemify-store-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Shopping Cart Management', () => {
  test('Add multiple different products to cart', async ({ page }) => {
    // 1. Login with standard_user credentials
    await page.goto('https://codemify-demo-app.vercel.app/demo-app');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('my_secret_code');
    await page.locator('[data-test="login-button"]').click();

    // 2. Click 'Add to Cart' for Codemify Backpack
    await page.getByTestId('add-to-cart-1').click();

    // 3. Click 'Add to Cart' for Codemify Bike Light
    await page.getByTestId('add-to-cart-2').click();

    // 4. Click 'Add to Cart' for Codemify Bolt T-Shirt
    await page.getByTestId('add-to-cart-3').click();

    // 5. Verify cart badge shows '3'
    await expect(page.getByRole('button', { name: 'Cart 3' })).toBeVisible();
  });
});
