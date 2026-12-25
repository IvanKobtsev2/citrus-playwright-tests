
import { type Page, expect } from '@playwright/test';

export class AuthPage {
  constructor(private readonly page: Page) {}

  async openLogin() {
    await this.page.getByText('Увійти', { exact: true }).click();
  }

  async expectPhoneFieldVisible() {
    await expect(
      this.page.locator('input[name="phone"]')
    ).toBeVisible();
  }

  async enterPhoneNumber(phone: string) {
    await this.page.locator('input[name="phone"]').fill(phone);
  }

  async clickNext() {
    await this.page.getByRole('button', { name: 'ДАЛІ' }).click();
  }

  async openEmailLogin() {
  await this.page.getByRole('button', {
    name: 'Увійти по email',
  }).click();
}

async expectNextButtonEnabled() {
  const nextButton = this.page.getByRole('button', {
    name: 'Далі',
  });

  await expect(nextButton).toBeEnabled();
}

async expectEmailLoginButtonVisible() {
  await expect(
    this.page.getByRole('button', { name: 'Увійти по email' })
  ).toBeVisible();
}

async expectEmailFieldVisible() {
  await expect(
    this.page.locator('input[name="email"]')
  ).toBeVisible();
}

async enterEmail(email: string) {
  await this.page.locator('input[name="email"]').fill(email);
}

async expectEmailNextButtonEnabled() {
  const nextButton = this.page.getByRole('button', {
    name: 'Далі',
  });

  await expect(nextButton).toBeEnabled();
}

async expectInvalidEmailError() {
  await expect(
    this.page.getByText('Введіть коректний email', {
      exact: true,
    })
  ).toBeVisible();
}

}
