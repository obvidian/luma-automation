import { Page } from '@playwright/test';

export class LoginPage {
  appLogo() {
    return this.page.locator('.app_logo');
  }
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(username: string, password: string) {
    await this.page.fill('input[data-test="username"]', username);
    await this.page.fill('input[data-test="password"]', password);
    await this.page.click('input[data-test="login-button"]');
  }

  errorMessage() {
    return this.page.locator('h3[data-test="error"]');
  }

    // Static helper for logging in as a user object
  static async loginAs(page: Page, user: { username: string; password: string }) {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(user.username, user.password);
  }
}
