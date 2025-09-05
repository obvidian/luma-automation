import { test, expect } from '@playwright/test';
import { USERS } from '../constants/users';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test('Add and remove multiple products from cart', async ({ page }) => {
  await LoginPage.loginAs(page, USERS.standard);
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.addToCart('sauce-labs-backpack');
  await inventoryPage.addToCart('sauce-labs-bike-light');
  await inventoryPage.goToCart();
  const cartPage = new CartPage(page);
  await expect(cartPage.cartItems()).toHaveCount(2);
  await cartPage.removeFromCart('sauce-labs-backpack');
  await expect(cartPage.cartItems()).toHaveCount(1);
  const badge = await cartPage.cartBadge().textContent();
  expect(badge).toBe('1');
});

test('Adding a non-existent product should not add to cart', async ({ page }) => {
  await LoginPage.loginAs(page, USERS.standard);
  const inventoryPage = new InventoryPage(page);
  const added = await inventoryPage.tryToAddToCart('non-existent-product');
  expect(added).toBe(false);
  await inventoryPage.goToCart();
  const cartPage = new CartPage(page);
  await expect(cartPage.cartItems()).toHaveCount(0);
});
