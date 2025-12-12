import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class CartPage extends BasePage {
  readonly pageHeading: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;
  readonly emptyCartMessage: Locator;
  readonly totalPrice: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { name: 'Your Shopping Cart' });
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.checkoutButton = page.getByTestId('checkout-button');
    this.emptyCartMessage = page.getByText('Your cart is empty');
    this.totalPrice = page.locator('text="Total:"').locator('..').getByText(/^\$/);
  }

  getProductInCart(productName: string) {
    return this.page.getByRole('listitem').filter({ hasText: productName });
  }

  getQuantityInput(productName: string) {
    return this.getProductInCart(productName).locator('[data-test="quantity"]');
  }

  getIncreaseQuantityButton(productName: string) {
    return this.getProductInCart(productName).getByRole('button', { name: '+' });
  }

  getDecreaseQuantityButton(productName: string) {
    return this.getProductInCart(productName).getByRole('button', { name: '-' });
  }

  getRemoveButton(productName: string) {
    return this.getProductInCart(productName).getByRole('button', { name: 'Remove' });
  }

  async increaseQuantity(productName: string) {
    await this.getIncreaseQuantityButton(productName).click();
  }

  async decreaseQuantity(productName: string) {
    await this.getDecreaseQuantityButton(productName).click();
  }

  async removeProduct(productName: string) {
    await this.getRemoveButton(productName).click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async verifyCartPageVisible() {
    await expect(this.pageHeading).toBeVisible();
  }

  async verifyProductInCart(productName: string, quantity?: number) {
    const product = this.getProductInCart(productName);
    await expect(product).toBeVisible();
    if (quantity !== undefined) {
      await expect(this.getQuantityInput(productName)).toHaveValue(quantity.toString());
    }
  }

  async verifyEmptyCart() {
    await expect(this.emptyCartMessage).toBeVisible();
    await expect(this.checkoutButton).not.toBeVisible();
  }

  async verifyTotalPrice(expectedTotal: string) {
    await expect(this.totalPrice).toHaveText(expectedTotal);
  }
}
