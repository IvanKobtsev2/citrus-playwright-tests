
import { type Page, expect } from '@playwright/test';

export class SearchPage {
  constructor(private readonly page: Page) {}

  
async searchProduct(productName: string) {
  const searchIcon = this.page.locator('.icon-component.search-icon');

  await expect(searchIcon).toBeVisible();
  await searchIcon.click();

  const searchInput = this.page.getByRole('textbox', { name: 'Пошук' });

  await expect(searchInput).toBeVisible();
  await searchInput.fill(productName);
  await searchInput.press('Enter');
}

async expectSearchResults(productName: string) {
  const productTitles = this.page.locator(
    '[class*="MainProductCard-module__title"]'
  );

  await expect(productTitles.first()).toBeVisible();

  await expect(
    productTitles.filter({
      hasText: new RegExp(productName, 'i'),
    }).first()
  ).toBeVisible();
}

async expectNoSearchResults() {
  await expect(
    this.page.getByText(/За вашим запитом нічого не знайдено/)
  ).toBeVisible();
}
}
