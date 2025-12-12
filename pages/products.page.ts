import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class ProductsPage extends BasePage {
  readonly pageHeading: Locator;
  readonly productsButton: Locator;
  readonly cartButton: Locator;
  readonly logoutButton: Locator;
  readonly productCount: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.getByRole('heading', { name: 'Products' });
    this.productsButton = page.getByRole('button', { name: 'Products' });
    this.cartButton = page.getByRole('button', { name: /^Cart( \d+)?$/ });
    this.logoutButton = page.getByRole('button', { name: 'Logout' });
    this.productCount = page.getByText(/\d+ items/);
  }

  getAddToCartButton(productId: number) {
    return this.page.getByTestId(`add-to-cart-${productId}`);
  }

  async addProductToCart(productId: number) {
    await this.getAddToCartButton(productId).click();
  }

  async addMultipleProductsToCart(productIds: number[]) {
    for (const id of productIds) {
      await this.addProductToCart(id);
    }
  }

  async verifyProductsPageVisible() {
    await expect(this.pageHeading).toBeVisible();
    await expect(this.productsButton).toBeVisible();
    await expect(this.cartButton).toBeVisible();
    await expect(this.logoutButton).toBeVisible();
  }

  async verifyProductCount(count: number) {
    await expect(this.productCount).toHaveText(`${count} items`);
  }

  async verifyCartBadge(count: number) {
    await expect(this.cartButton).toHaveText(`Cart${count}`);
  }

  async navigateToCart() {
    await this.cartButton.click();
  }

  async logout() {
    await this.logoutButton.click();
  }
}
