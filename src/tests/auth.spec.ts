import { test, expect } from '@playwright/test';
import { USERS } from '../constants/users';
import { LoginPage } from '../pages/LoginPage';

test('Locked out user cannot login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await LoginPage.loginAs(page, USERS.lockedOut);
  await expect(loginPage.errorMessage()).toContainText('Sorry, this user has been locked out.');
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});

test('Login with invalid credentials shows error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('invalid_user', 'wrong_password');
  await expect(loginPage.errorMessage()).toContainText('Username and password do not match');
});
