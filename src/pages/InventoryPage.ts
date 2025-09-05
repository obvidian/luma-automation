import { Page } from '@playwright/test';

export class InventoryPage {
  sortDropdown() {
    return this.page.locator('select.inventory_sort_container');
  }

  async sortBy(option: string) {
    const dropdown = this.sortDropdown();
    if (await dropdown.count() > 0) {
      await dropdown.selectOption(option);
    } else {
      const comboBox = this.page.getByRole('combobox');
      await comboBox.selectOption(option);
    }
  }

  firstProductName() {
    return this.page.locator('.inventory_item_name').first();
  }

  firstProductPrice() {
    return this.page.locator('.inventory_item_price').first();
  }

  async openProductDetails(productId: string) {
    await this.page.click(`a[id="${productId}_title_link"]`);
  }

  productDetailsName() {
    return this.page.locator('.inventory_details_name');
  }

  productDetailsPrice() {
    return this.page.locator('.inventory_details_price');
  }
  // ...existing code...
  async tryToAddToCart(productTestId: string): Promise<boolean> {
    try {
      await this.page.click(`button[data-test="add-to-cart-${productTestId}"]`, { timeout: 3000 });
      return true;
    } catch (e) {
      return false;
    }
  }
  constructor(private page: Page) {}

  async addToCart(productTestId: string) {
    await this.page.click(`button[data-test="add-to-cart-${productTestId}"]`);
  }

  async goToCart() {
    await this.page.click('a.shopping_cart_link');
  }
}
