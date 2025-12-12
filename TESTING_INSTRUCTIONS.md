# Playwright Testing Instructions - Codemify Store

## Overview

This document provides comprehensive instructions for creating Playwright tests using the Page Object Model (POM) pattern and custom fixtures. Follow these guidelines to maintain consistency and reusability across all test implementations.

## Project Structure

```
playwright-agents-demo/
├── pages/                          # Page Object Models
│   ├── base.page.ts               # Base page class
│   ├── login.page.ts              # Login page
│   ├── products.page.ts           # Products page
│   ├── cart.page.ts               # Cart page
│   ├── checkout.page.ts           # Checkout page
│   └── index.ts                   # Barrel export file
├── tests/
│   ├── fixtures/
│   │   └── auth.fixture.ts        # Authentication fixture
│   ├── authentication/            # Authentication tests
│   ├── products/                  # Product browsing tests
│   ├── cart/                      # Cart management tests
│   ├── checkout/                  # Checkout process tests
│   └── e2e/                       # End-to-end tests
├── specs/
│   └── codemify-store-test-plan.md  # Test plan reference
└── playwright.config.js           # Playwright configuration
```

## Architecture Patterns

### 1. Page Object Model (POM)

Each page in the application has a corresponding Page Object class that encapsulates:

- Element locators
- Page-specific actions
- Page-specific assertions

**Benefits:**

- Centralized element locators
- Reusable methods across tests
- Easy maintenance when UI changes
- Better readability

### 2. Custom Fixtures

Fixtures handle common setup and teardown operations:

- **`authenticatedPage`**: Provides a page that's already logged in with `standard_user`

## Creating Page Objects

### Base Page Class

All page objects extend `BasePage`:

```typescript
import { Page } from "@playwright/test";

export class BasePage {
  constructor(protected page: Page) {}

  async goto(path: string) {
    await this.page.goto(
      `https://codemify-demo-app.vercel.app/demo-app${path}`
    );
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState("domcontentloaded");
  }
}
```

### Creating a New Page Object

**Example: `ProductsPage`**

```typescript
import { Page, Locator, expect } from "@playwright/test";
import { BasePage } from "./base.page";

export class ProductsPage extends BasePage {
  // 1. Define locators as readonly properties
  readonly pageHeading: Locator;
  readonly cartButton: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);
    // 2. Initialize locators in constructor
    this.pageHeading = page.getByRole("heading", { name: "Products" });
    this.cartButton = page.getByRole("button", { name: /^Cart( \d+)?$/ });
    this.logoutButton = page.getByRole("button", { name: "Logout" });
  }

  // 3. Dynamic locators as methods
  getAddToCartButton(productId: number) {
    return this.page.getByTestId(`add-to-cart-${productId}`);
  }

  // 4. Action methods
  async addProductToCart(productId: number) {
    await this.getAddToCartButton(productId).click();
  }

  async addMultipleProductsToCart(productIds: number[]) {
    for (const id of productIds) {
      await this.addProductToCart(id);
    }
  }

  async navigateToCart() {
    await this.cartButton.click();
  }

  // 5. Assertion methods
  async verifyProductsPageVisible() {
    await expect(this.pageHeading).toBeVisible();
    await expect(this.cartButton).toBeVisible();
    await expect(this.logoutButton).toBeVisible();
  }

  async verifyCartBadge(count: number) {
    await expect(this.cartButton).toHaveText(`Cart ${count}`);
  }
}
```

### Key Principles for Page Objects

1. **Locator Naming**: Use descriptive names that reflect the element's purpose

   - `loginButton`, `usernameInput`, `pageHeading`

2. **Locator Strategy Priority**:

   1. `data-test` attributes (most reliable)
   2. Semantic roles (`getByRole`)
   3. Accessible names (`getByLabel`, `getByText`)
   4. CSS selectors (last resort)

3. **Method Naming**:

   - Actions: `async addProductToCart()`, `async login()`
   - Verifications: `async verifyProductsPageVisible()`
   - Getters: `getAddToCartButton(productId)`

4. **Return Types**:

   - Methods should be `async` if they interact with the page
   - Locator getters can be synchronous

5. **Avoid Test Logic in Page Objects**:
   - Keep assertions in verification methods
   - Don't put test expectations in action methods

## Using Fixtures

### Authentication Fixture

The `auth.fixture.ts` provides an authenticated page:

```typescript
import { test as base, expect, Page } from "@playwright/test";
import { LoginPage } from "../../pages";

type AuthFixtures = {
  authenticatedPage: Page;
};

export const test = base.extend<AuthFixtures>({
  authenticatedPage: async ({ page }, use) => {
    // Setup: Navigate and login
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.loginAsStandardUser();

    // Provide authenticated page to test
    await use(page);

    // Teardown happens automatically
  },
});

export { expect };
```

### Using the Authentication Fixture

For tests that require a logged-in user:

```typescript
import { test, expect } from "../fixtures/auth.fixture";
import { ProductsPage, CartPage } from "../../pages";

test.describe("Shopping Cart Management", () => {
  test("Add single product to cart", async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);

    // User is already logged in via fixture
    await productsPage.addProductToCart(1);
    await productsPage.verifyCartBadge(1);
  });
});
```

### When NOT to Use the Fixture

For authentication tests themselves:

```typescript
import { test } from "@playwright/test";
import { LoginPage, ProductsPage } from "../../pages";

test.describe("Authentication", () => {
  test("Successful login with standard user", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.navigate();
    await loginPage.loginAsStandardUser();
    await productsPage.verifyProductsPageVisible();
  });
});
```

## Writing Tests

### Test Structure Template

```typescript
// 1. Import test runner and expect
import { test, expect } from "../fixtures/auth.fixture"; // or '@playwright/test'

// 2. Import required page objects
import { ProductsPage, CartPage, CheckoutPage } from "../../pages";

// 3. Describe block for test suite
test.describe("Feature Name", () => {
  // 4. Individual test
  test("Test scenario description", async ({ authenticatedPage }) => {
    // 5. Initialize page objects
    const productsPage = new ProductsPage(authenticatedPage);
    const cartPage = new CartPage(authenticatedPage);

    // 6. Test steps with comments matching test plan
    // 1. Add product to cart
    await productsPage.addProductToCart(1);

    // 2. Navigate to cart
    await productsPage.navigateToCart();

    // 3. Verify cart contents
    await cartPage.verifyProductInCart("Codemify Backpack", 1);
    await cartPage.verifyTotalPrice("$29.99");
  });
});
```

### Test Implementation Checklist

- [ ] Reference the test plan scenario in comments
- [ ] Import appropriate test runner (`test` with or without fixture)
- [ ] Import required page objects from `../../pages`
- [ ] Initialize page objects in test
- [ ] Add descriptive comments for each test step
- [ ] Use page object methods instead of direct page interactions
- [ ] Include verification steps matching expected results
- [ ] Follow the test plan step numbers in comments

## Best Practices

### 1. Locator Best Practices

```typescript
// ✅ Good - Use data-test attributes
this.loginButton = page.getByTestId("login-button");

// ✅ Good - Use semantic roles
this.pageHeading = page.getByRole("heading", { name: "Products" });

// ✅ Good - Use accessible labels
this.emailInput = page.getByLabel("Email");

// ❌ Avoid - Fragile CSS selectors
this.loginButton = page.locator(".btn-primary.login-btn");
```

### 2. Async/Await Usage

```typescript
// ✅ Always await Playwright methods
await page.click("button");
await expect(element).toBeVisible();

// ❌ Never forget await
page.click("button"); // This will cause issues!
```

### 3. Assertions

```typescript
// ✅ Use Playwright's auto-waiting assertions
await expect(element).toBeVisible();
await expect(element).toHaveText("Expected");
await expect(element).toHaveCount(5);

// ❌ Avoid manual waits
await page.waitForTimeout(5000); // Never do this!
```

### 4. Test Data Management

```typescript
// ✅ Define test data clearly
const validCheckoutInfo = {
  firstName: "John",
  lastName: "Doe",
  email: "john.doe@example.com",
  // ...
};
await checkoutPage.fillCheckoutForm(validCheckoutInfo);

// ✅ Use helper methods for common data
await checkoutPage.fillWithDefaultTestData();
```

### 5. Error Handling

```typescript
// ✅ Let tests fail naturally with meaningful errors
await expect(element).toBeVisible(); // Fails with clear message

// ❌ Don't swallow errors
try {
  await element.click();
} catch (e) {
  // Don't hide the error
}
```

## Common Test Patterns

### Pattern 1: Authentication Tests

```typescript
import { test } from "@playwright/test";
import { LoginPage, ProductsPage } from "../../pages";

test.describe("Authentication", () => {
  test("Successful login", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await loginPage.navigate();
    await loginPage.loginAsStandardUser();
    await productsPage.verifyProductsPageVisible();
  });

  test("Failed login", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await loginPage.loginAsLockedOutUser();
    await loginPage.verifyErrorMessage("locked out");
  });
});
```

### Pattern 2: Cart Management Tests (with Auth Fixture)

```typescript
import { test, expect } from "../fixtures/auth.fixture";
import { ProductsPage, CartPage } from "../../pages";

test.describe("Shopping Cart Management", () => {
  test("Add multiple products to cart", async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);
    const cartPage = new CartPage(authenticatedPage);

    await productsPage.addMultipleProductsToCart([1, 2, 3]);
    await productsPage.verifyCartBadge(3);

    await productsPage.navigateToCart();
    await cartPage.verifyProductInCart("Codemify Backpack");
    await cartPage.verifyProductInCart("Codemify Bike Light");
    await cartPage.verifyProductInCart("Codemify Bolt T-Shirt");
  });
});
```

### Pattern 3: Checkout Tests (with Auth Fixture)

```typescript
import { test, expect } from "../fixtures/auth.fixture";
import { ProductsPage, CartPage, CheckoutPage } from "../../pages";

test.describe("Checkout Process", () => {
  test("Complete checkout with valid information", async ({
    authenticatedPage,
  }) => {
    const productsPage = new ProductsPage(authenticatedPage);
    const cartPage = new CartPage(authenticatedPage);
    const checkoutPage = new CheckoutPage(authenticatedPage);

    // Add products
    await productsPage.addMultipleProductsToCart([1, 2]);

    // Navigate to checkout
    await productsPage.navigateToCart();
    await cartPage.proceedToCheckout();

    // Fill and submit checkout form
    await checkoutPage.fillWithDefaultTestData();
    await checkoutPage.completeOrder();

    // Verify success
    await expect(productsPage.cartButton).toHaveText("Cart");
  });
});
```

### Pattern 4: E2E Tests

```typescript
import { test, expect } from "../fixtures/auth.fixture";
import { ProductsPage, CartPage, CheckoutPage } from "../../pages";

test.describe("End-to-End User Journey", () => {
  test("Complete shopping flow from login to order", async ({
    authenticatedPage,
  }) => {
    const productsPage = new ProductsPage(authenticatedPage);
    const cartPage = new CartPage(authenticatedPage);
    const checkoutPage = new CheckoutPage(authenticatedPage);

    // Browse and add products
    await productsPage.addProductToCart(1);
    await productsPage.addProductToCart(3);

    // View and modify cart
    await productsPage.navigateToCart();
    await cartPage.increaseQuantity("Codemify Backpack");
    await cartPage.verifyTotalPrice("$45.98");

    // Complete checkout
    await cartPage.proceedToCheckout();
    await checkoutPage.fillWithDefaultTestData();
    await checkoutPage.completeOrder();

    // Verify order success
    await expect(productsPage.pageHeading).toBeVisible();
    await expect(productsPage.cartButton).toHaveText("Cart");
  });
});
```

## Running Tests

### Run All Tests

```bash
npm test
```

### Run Specific Test File

```bash
npm test tests/authentication/successful-login.spec.ts
```

### Run Tests in Headed Mode

```bash
npm run test:headed
```

### Run Specific Test Suite

```bash
npm test -- --grep "Authentication"
```

### Debug Mode

```bash
npm run test:debug
```

## Creating New Tests - Step-by-Step Guide

### Step 1: Review the Test Plan

- Open `specs/codemify-store-test-plan.md`
- Identify the test scenario you're implementing
- Note the steps and expected results

### Step 2: Determine Required Page Objects

- List all pages the test will interact with
- Check if page objects already exist in `pages/`
- If not, create new page objects (see "Creating Page Objects")

### Step 3: Choose Test Runner

```typescript
// For tests requiring authentication:
import { test, expect } from "../fixtures/auth.fixture";

// For authentication tests or tests starting from login:
import { test, expect } from "@playwright/test";
```

### Step 4: Create Test File

- Place in appropriate directory based on feature
- Name file: `{test-description}.spec.ts`
- Example: `tests/cart/add-multiple-products.spec.ts`

### Step 5: Write Test Structure

```typescript
// Add reference comments
// spec: specs/codemify-store-test-plan.md
// seed: tests/seed.spec.ts (if applicable)

import { test, expect } from "../fixtures/auth.fixture";
import { RequiredPage1, RequiredPage2 } from "../../pages";

test.describe("Feature Name", () => {
  test("Scenario description from test plan", async ({ authenticatedPage }) => {
    // Initialize page objects
    const page1 = new RequiredPage1(authenticatedPage);
    const page2 = new RequiredPage2(authenticatedPage);

    // Implement test steps with comments matching test plan
  });
});
```

### Step 6: Implement Test Steps

- Follow test plan step numbers in comments
- Use page object methods
- Add verification steps for expected results

### Step 7: Run and Verify

```bash
npm run test:headed tests/your-feature/your-test.spec.ts
```

### Step 8: Update Exports (if new page objects created)

Add to `pages/index.ts`:

```typescript
export { YourNewPage } from "./your-new.page";
```

## Extending the Framework

### Creating New Fixtures

If you need a new fixture (e.g., for a different user role):

```typescript
// tests/fixtures/admin.fixture.ts
import { test as base, expect, Page } from "@playwright/test";
import { LoginPage } from "../../pages";

type AdminFixtures = {
  adminPage: Page;
};

export const test = base.extend<AdminFixtures>({
  adminPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login("admin_user", "admin_password");
    await use(page);
  },
});

export { expect };
```

### Adding Helper Methods to Page Objects

For complex interactions that are reused:

```typescript
// Add to ProductsPage
async addProductsAndNavigateToCart(productIds: number[]) {
  await this.addMultipleProductsToCart(productIds);
  await this.navigateToCart();
}
```

### Creating Test Data Builders

For complex data structures:

```typescript
// tests/helpers/checkout-data.builder.ts
export class CheckoutDataBuilder {
  private data: CheckoutInfo = {
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    address: "123 Main Street",
    city: "New York",
    state: "NY",
    zipCode: "10001",
    cardNumber: "4111111111111111",
    expiryDate: "12/25",
    cvv: "123",
  };

  withInvalidEmail() {
    this.data.email = "invalid-email";
    return this;
  }

  withExpiredCard() {
    this.data.expiryDate = "01/20";
    return this;
  }

  build(): CheckoutInfo {
    return this.data;
  }
}

// Usage in test:
const invalidData = new CheckoutDataBuilder().withInvalidEmail().build();
```

## Troubleshooting

### Common Issues

**Issue**: Test can't find element

```typescript
// Solution: Check locator strategy and add wait
await expect(element).toBeVisible();
```

**Issue**: Test is flaky

```typescript
// Solution: Use Playwright's auto-waiting instead of manual waits
// ❌ Don't do this:
await page.waitForTimeout(5000);

// ✅ Do this:
await expect(element).toBeVisible();
```

**Issue**: Page object changes not reflected

```typescript
// Solution: Ensure export in pages/index.ts
export { YourPage } from "./your.page";
```

## Quick Reference

### Essential Commands

```bash
npm test                              # Run all tests
npm run test:headed                   # Run with browser visible
npm run test:debug                    # Run in debug mode
npm test -- --grep "pattern"          # Run tests matching pattern
npm test tests/path/to/test.spec.ts   # Run specific test file
```

### Common Imports

```typescript
// For tests with auth
import { test, expect } from "../fixtures/auth.fixture";

// For authentication tests
import { test, expect } from "@playwright/test";

// Import page objects
import { LoginPage, ProductsPage, CartPage, CheckoutPage } from "../../pages";
```

### Locator Strategies (Priority Order)

```typescript
page.getByTestId("element-id"); // 1. data-test attribute
page.getByRole("button", { name: "Click Me" }); // 2. Semantic role
page.getByLabel("Email"); // 3. Form labels
page.getByText("Some Text"); // 4. Text content
page.locator(".css-selector"); // 5. CSS (last resort)
```

## Next Steps

1. Review existing page objects in `pages/` directory
2. Review existing tests in `tests/` directory
3. Choose a test scenario from `specs/codemify-store-test-plan.md`
4. Follow the "Creating New Tests" guide above
5. Run and verify your test

For questions or clarifications, refer to:

- Playwright documentation: https://playwright.dev
- Test plan: `specs/codemify-store-test-plan.md`
- Example tests in `tests/` directory
