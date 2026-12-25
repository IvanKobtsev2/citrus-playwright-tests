import { type Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private readonly page: Page) {}

  async open() {
  console.log('Виконується HomePage.open()');
  await this.page.goto('https://citrus.ua/');
}
  

  async expectLoaded() {
    await expect(this.page).toHaveURL(/citrus\.ua/);
    await expect(this.page).toHaveTitle(/ЦИТРУС/i);
    await expect(this.page.locator('body')).toBeVisible();
  }
}