// spec: specs/codemify-store-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '../fixtures/auth.fixture';
import { ProductsPage } from '../../pages';

test.describe('Shopping Cart Management', () => {
  test('Add multiple different products to cart', async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);

    // 2-4. Add multiple products to cart
    await productsPage.addMultipleProductsToCart([1, 2, 3]);

    // 5. Verify cart badge shows '3'
    await productsPage.verifyCartBadge(3);
  });
});
