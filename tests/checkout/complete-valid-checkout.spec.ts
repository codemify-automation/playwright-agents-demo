// spec: specs/codemify-store-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/auth.fixture';
import { ProductsPage, CartPage, CheckoutPage } from '../../pages';

test.describe('Checkout Process', () => {
  test('Complete checkout with valid information', async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);
    const cartPage = new CartPage(authenticatedPage);
    const checkoutPage = new CheckoutPage(authenticatedPage);
    
    await productsPage.addMultipleProductsToCart([1, 2]);

    // 2. Navigate to Checkout page
    await productsPage.navigateToCart();
    await cartPage.proceedToCheckout();

    // 3-12. Fill checkout form with test data
    await checkoutPage.fillWithDefaultTestData();

    // 13. Click 'Complete Order' button
    await checkoutPage.completeOrder();
    await authenticatedPage.pause();

    // Verify successful order completion - redirected to products page and cart is empty
    await expect(productsPage.pageHeading).toBeVisible();
    await expect(productsPage.cartButton).toHaveText('Cart');
  });
});
