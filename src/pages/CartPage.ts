import { Page } from '@playwright/test';

export class CartPage {
  cartItems() {
    return this.page.locator('.cart_item');
  }
  async removeFromCart(productTestId: string) {
    await this.page.click(`button[data-test="remove-${productTestId}"]`);
  }

  cartBadge() {
    return this.page.locator('.shopping_cart_badge');
  }
  constructor(private page: Page) {}

  async checkout() {
    await this.checkoutButton().click();
  }

  checkoutButton() {
    return this.page.locator('button[data-test="checkout"]');
  }

}
