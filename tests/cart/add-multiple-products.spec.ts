// spec: specs/codemify-store-test-plan.md
// seed: tests/seed.spec.ts

import { test } from '@playwright/test';
import { LoginPage, ProductsPage } from '../../pages';

test.describe('Shopping Cart Management', () => {
  test('Add multiple different products to cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    // 1. Login with standard_user credentials
    await loginPage.navigate();
    await loginPage.loginAsStandardUser();

    // 2-4. Add multiple products to cart
    await productsPage.addMultipleProductsToCart([1, 2, 3]);

    // 5. Verify cart badge shows '3'
    await productsPage.verifyCartBadge(3);
  });
});
