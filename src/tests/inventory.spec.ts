import { test, expect } from '@playwright/test';
import { USERS } from '../constants/users';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

test('Products can be sorted by name and price', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  await LoginPage.loginAs(page, USERS.standard);
  await inventoryPage.sortBy('az');
  await expect(inventoryPage.firstProductName()).toContainText('Sauce Labs Backpack');
  await inventoryPage.sortBy('za');
  await expect(inventoryPage.firstProductName()).toContainText('Test.allTheThings() T-Shirt (Red)');
  await inventoryPage.sortBy('lohi');
  await expect(inventoryPage.firstProductPrice()).toContainText('$7.99');
  await inventoryPage.sortBy('hilo');
  await expect(inventoryPage.firstProductPrice()).toContainText('$49.99');
});

test('Product details page shows correct info', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  await LoginPage.loginAs(page, USERS.standard);
  await inventoryPage.openProductDetails('item_4');
  await expect(inventoryPage.productDetailsName()).toContainText('Sauce Labs Backpack');
  await expect(inventoryPage.productDetailsPrice()).toContainText('$29.99');
});
