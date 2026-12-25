
import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { AuthPage } from '../pages/AuthPage';

test.describe('Auth tests', { tag: '@auth' }, () => {

  test('user can open phone login form', { tag: '@auth-phone' }, async ({ page }) => {
    const homePage = new HomePage(page);
    const authPage = new AuthPage(page);

    await homePage.open();
    await authPage.openLogin();
    await authPage.expectPhoneFieldVisible();
  });

test('user can enter email for login', { tag: '@auth-email' }, async ({ page }) => {
  const homePage = new HomePage(page);
  const authPage = new AuthPage(page);

  await homePage.open();
  await authPage.openLogin();
  await authPage.openEmailLogin();

  await authPage.expectEmailFieldVisible();
  await authPage.enterEmail('test@example.com');
  await authPage.expectEmailNextButtonEnabled();
});

test('user can enter phone number', { tag: '@auth-phone-input' }, async ({ page }) => {
  const homePage = new HomePage(page);
  const authPage = new AuthPage(page);

  await homePage.open();
  await authPage.openLogin();
  await authPage.expectPhoneFieldVisible();

  await authPage.enterPhoneNumber('0501234567');
  await authPage.expectNextButtonEnabled();
});

test('user sees validation error for invalid email', { tag: '@auth-invalid-email' }, async ({ page }) => {
  const homePage = new HomePage(page);
  const authPage = new AuthPage(page);

  await homePage.open();
  await authPage.openLogin();
  await authPage.openEmailLogin();

  await authPage.expectEmailFieldVisible();
  await authPage.enterEmail('invalid-email');
  await authPage.expectInvalidEmailError();
});

});
