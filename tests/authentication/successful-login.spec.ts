// spec: specs/codemify-store-test-plan.md
// seed: tests/seed.spec.ts

import { test } from '@playwright/test';
import { LoginPage, ProductsPage } from '../../pages';

test.describe('Authentication', () => {
  test('Successful login with standard user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    // 1. Navigate to the application login page and login
    await loginPage.navigate();
    await loginPage.loginAsStandardUser();

    // Verify user is redirected to the Products page
    await productsPage.verifyProductsPageVisible();

    // Verify product list is visible with multiple items
    await productsPage.verifyProductCount(6);
  });
});
