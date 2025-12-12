import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './base.page';

export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
}

export class CheckoutPage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly addressInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly zipCodeInput: Locator;
  readonly cardNumberInput: Locator;
  readonly expiryDateInput: Locator;
  readonly cvvInput: Locator;
  readonly completeOrderButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByTestId('first-name-input');
    this.lastNameInput = page.getByTestId('last-name-input');
    this.emailInput = page.getByTestId('email-input');
    this.addressInput = page.getByTestId('address-input');
    this.cityInput = page.getByTestId('city-input');
    this.stateInput = page.getByTestId('state-input');
    this.zipCodeInput = page.getByTestId('zip-code-input');
    this.cardNumberInput = page.getByTestId('card-number-input');
    this.expiryDateInput = page.getByTestId('expiry-date-input');
    this.cvvInput = page.getByTestId('cvv-input');
    this.completeOrderButton = page.getByTestId('complete-order-button');
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
  }

  async fillCheckoutForm(info: CheckoutInfo) {
    await this.firstNameInput.fill(info.firstName);
    await this.lastNameInput.fill(info.lastName);
    await this.emailInput.fill(info.email);
    await this.addressInput.fill(info.address);
    await this.cityInput.fill(info.city);
    await this.stateInput.fill(info.state);
    await this.zipCodeInput.fill(info.zipCode);
    await this.cardNumberInput.fill(info.cardNumber);
    await this.expiryDateInput.fill(info.expiryDate);
    await this.cvvInput.fill(info.cvv);
  }

  async completeOrder() {
    await this.completeOrderButton.click();
  }

  async cancelCheckout() {
    await this.cancelButton.click();
  }

  async fillAndCompleteCheckout(info: CheckoutInfo) {
    await this.fillCheckoutForm(info);
    await this.completeOrder();
  }

  // Default test data helper
  async fillWithDefaultTestData() {
    await this.fillCheckoutForm({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      address: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      cardNumber: '4111111111111111',
      expiryDate: '12/25',
      cvv: '123',
    });
  }
}
