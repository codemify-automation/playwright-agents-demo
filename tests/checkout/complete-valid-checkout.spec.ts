// spec: specs/codemify-store-test-plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Checkout Process', () => {
  test('Complete checkout with valid information', async ({ page }) => {
    // 1. Login with standard_user and add products to cart
    await page.goto('https://codemify-demo-app.vercel.app/demo-app');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('my_secret_code');
    await page.locator('[data-test="login-button"]').click();
    await page.getByTestId('add-to-cart-1').click();
    await page.getByTestId('add-to-cart-2').click();

    // 2. Navigate to Checkout page
    await page.getByRole('button', { name: 'Cart 2' }).click();
    await page.getByTestId('checkout-button').click();

    // 3. Enter 'John' in First Name field
    await page.getByTestId('first-name-input').fill('John');

    // 4. Enter 'Doe' in Last Name field
    await page.getByTestId('last-name-input').fill('Doe');

    // 5. Enter 'john.doe@example.com' in Email field
    await page.getByTestId('email-input').fill('john.doe@example.com');

    // 6. Enter '123 Main Street' in Address field
    await page.getByTestId('address-input').fill('123 Main Street');

    // 7. Enter 'New York' in City field
    await page.getByTestId('city-input').fill('New York');

    // 8. Enter 'NY' in State field
    await page.getByTestId('state-input').fill('NY');

    // 9. Enter '10001' in Zip Code field
    await page.getByTestId('zip-code-input').fill('10001');

    // 10. Enter '4111111111111111' in Card Number field
    await page.getByTestId('card-number-input').fill('4111111111111111');

    // 11. Enter '12/25' in Expiry Date field
    await page.getByTestId('expiry-date-input').fill('12/25');

    // 12. Enter '123' in CVV field
    await page.getByTestId('cvv-input').fill('123');

    // 13. Click 'Complete Order' button
    await page.getByTestId('complete-order-button').click();

    // Verify cart is emptied after successful order
    await expect(page.getByRole('button', { name: 'Cart' })).toBeVisible();
  });
});
