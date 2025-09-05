import { test, expect } from '@playwright/test';
import { USERS } from '../constants/users';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('Standard user can place order', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await LoginPage.loginAs(page, USERS.standard);
  await inventoryPage.addToCart('sauce-labs-backpack');
  await inventoryPage.goToCart();
  await expect(page.locator('.cart_item')).toContainText('Sauce Labs Backpack');
  await cartPage.checkout();
  await checkoutPage.fillInfo('John', 'Doe', '12345');
  await checkoutPage.continue();
  await checkoutPage.finish();
  await expect(checkoutPage.confirmationHeader()).toContainText('Thank you for your order!');
  await expect(page).toHaveURL(/.*checkout-complete.*/);
});

test('Checkout with missing info should show error', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await LoginPage.loginAs(page, USERS.standard);
  await inventoryPage.addToCart('sauce-labs-backpack');
  await inventoryPage.goToCart();
  await cartPage.checkout();
  await checkoutPage.fillInfo('', 'Doe', '12345');
  await checkoutPage.continue();
  await expect(checkoutPage.errorMessage()).toContainText('Error: First Name is required');
  await expect(page).toHaveURL(/.*checkout-step-one.*/);
});

test('Checkout with missing last name shows error', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  await LoginPage.loginAs(page, USERS.standard);
  await inventoryPage.addToCart('sauce-labs-backpack');
  await inventoryPage.goToCart();
  await cartPage.checkout();
  await checkoutPage.fillInfo('John', '', '12345');
  await checkoutPage.continue();
  await expect(checkoutPage.errorMessage()).toContainText('Error: Last Name is required');
});

test('Checkout with missing postal code shows error', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);
  await LoginPage.loginAs(page, USERS.standard);
  await inventoryPage.addToCart('sauce-labs-backpack');
  await inventoryPage.goToCart();
  await cartPage.checkout();
  await checkoutPage.fillInfo('John', 'Doe', '');
  await checkoutPage.continue();
  await expect(checkoutPage.errorMessage()).toContainText('Error: Postal Code is required');
});

test('Checkout with empty cart should not proceed', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  await LoginPage.loginAs(page, USERS.standard);
  await inventoryPage.goToCart();
  await cartPage.checkoutButton().click();
  await expect(page.locator('input[data-test="firstName"]')).toBeVisible();
  await expect(page.locator('.cart_item')).toHaveCount(0);
});
