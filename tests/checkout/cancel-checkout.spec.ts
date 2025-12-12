// spec: specs/codemify-store-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/auth.fixture';
import { ProductsPage, CartPage, CheckoutPage } from '../../pages';

test.describe('Checkout Process', () => {
  test('Cancel checkout and return to cart', async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);
    const cartPage = new CartPage(authenticatedPage);
    const checkoutPage = new CheckoutPage(authenticatedPage);

    // 1. Add products to cart (login handled by fixture)
    await productsPage.addMultipleProductsToCart([1, 2]);

    // 2. Navigate to Checkout page
    await productsPage.navigateToCart();
    await cartPage.proceedToCheckout();

    // 3. Click 'Cancel' button
    await checkoutPage.cancelCheckout();

    // Verify user is redirected back to the Cart page
    await cartPage.verifyCartPageVisible();

    // Verify cart still contains all previously added items
    await cartPage.verifyProductInCart('Codemify Backpack');
    await cartPage.verifyProductInCart('Codemify Bike Light');

    // Verify cart total remains unchanged
    await cartPage.verifyTotalPrice('$39.98');
  });
});
