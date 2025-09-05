import { test, expect } from '@playwright/test';
import { USERS } from '../constants/users';
import { LoginPage } from '../pages/LoginPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('Footer links are present and correct', async ({ page }) => {
  await LoginPage.loginAs(page, USERS.standard);
  await expect(page.locator('a[href="https://twitter.com/saucelabs"]')).toBeVisible();
  await expect(page.locator('a[href="https://www.facebook.com/saucelabs"]')).toBeVisible();
  await expect(page.locator('a[href="https://www.linkedin.com/company/sauce-labs/"]')).toBeVisible();
});

test('Logo and branding are visible', async ({ page }) => {
  await LoginPage.loginAs(page, USERS.standard);
  const loginPage = new LoginPage(page);
  await expect(loginPage.appLogo()).toBeVisible();
  await expect(page).toHaveTitle('Swag Labs');
});

test('Menu actions: logout and reset app state', async ({ page }) => {
  const checkoutPage = new CheckoutPage(page);
  await LoginPage.loginAs(page, USERS.standard);
  await checkoutPage.openMenu();
  await checkoutPage.resetAppState();
  await checkoutPage.logout();
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});
