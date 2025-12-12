import { test as base, expect, Page } from '@playwright/test';
import { LoginPage } from '../../pages';

type AuthFixtures = {
  authenticatedPage: Page;
};

export const test = base.extend<AuthFixtures>({
  authenticatedPage: async ({ page }, use) => {
    // Setup: Navigate to login page and authenticate
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.loginAsStandardUser();
    
    // Provide the authenticated page to the test
    await use(page);
    
    // Teardown happens automatically
  },
});

export { expect };
