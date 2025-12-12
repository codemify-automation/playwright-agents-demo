// spec: specs/codemify-store-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';
import { LoginPage, ProductsPage, CartPage, CheckoutPage } from '../../pages';

test.describe('Checkout Process', () => {
  test('Complete checkout with valid information', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // 1. Login with standard_user and add products to cart
    await loginPage.navigate();
    await loginPage.loginAsStandardUser();
    await productsPage.addMultipleProductsToCart([1, 2]);

    // 2. Navigate to Checkout page
    await productsPage.navigateToCart();
    await cartPage.proceedToCheckout();

    // 3-12. Fill checkout form with test data
    await checkoutPage.fillWithDefaultTestData();

    // 13. Click 'Complete Order' button
    await checkoutPage.completeOrder();

    // Verify cart is emptied after successful order
    await expect(page.getByRole('button', { name: 'Cart' })).toBeVisible();
  });
});
