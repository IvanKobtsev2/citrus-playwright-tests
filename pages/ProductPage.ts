
import { type Page, expect } from '@playwright/test';

export class ProductPage {
  constructor(private readonly page: Page) {}

  
async openFirstProduct(productName: string) {
  const productTitle = this.page
    .locator('[class*="MainProductCard-module__title"]')
    .filter({ hasText: new RegExp(productName, 'i') })
    .first();

  await expect(productTitle).toBeVisible();
  await productTitle.click();
}
 
async expectProductPageOpened(productName: string) {
  await expect(this.page).not.toHaveURL('https://citrus.ua/');

  const productTitle = this.page.locator('h1').first();

  await expect(productTitle).toBeVisible();
  await expect(productTitle).toContainText(productName);
}

async expectProductPriceVisible() {
  const price = this.page.locator('[data-price]');

  await expect(price.first()).toBeVisible();
}

async addToCart() {
  const buyButton = this.page.getByRole('button', {
    name: 'Купити',
  });

  await expect(buyButton).toBeVisible();
  await buyButton.click();
}

async confirmAddToCart() {
  const addToCartLink = this.page.locator('a.link.link-dashed', {
    hasText: 'В кошик',
  });

  await expect(addToCartLink).toBeVisible();
  await addToCartLink.click();
}

}
