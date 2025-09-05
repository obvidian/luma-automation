import { Page } from '@playwright/test';

export class CheckoutPage {
  async openMenu() {
    await this.page.click('button[id="react-burger-menu-btn"]');
  }

  async resetAppState() {
    await this.page.click('a[id="reset_sidebar_link"]');
  }

  async logout() {
    await this.page.click('a[id="logout_sidebar_link"]');
  }
  constructor(private page: Page) {}

  async fillInfo(firstName: string, lastName: string, postalCode: string) {
    await this.page.fill('input[data-test="firstName"]', firstName);
    await this.page.fill('input[data-test="lastName"]', lastName);
    await this.page.fill('input[data-test="postalCode"]', postalCode);
  }

  async continue() {
    await this.page.click('input[data-test="continue"]');
  }

  async finish() {
    await this.page.click('button[data-test="finish"]');
  }

  confirmationHeader() {
    return this.page.locator('h2.complete-header');
  }

  errorMessage() {
    return this.page.locator('h3[data-test="error"]');
  }
}
