
import { type Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  async expectProductInCart(productName: string) {
    const cartProduct = this.page
      .locator('a.link.line-clamp-2.medium.f-secondary')
      .filter({ hasText: productName });

    await expect(cartProduct).toBeVisible();
  }

  async expectProductQuantity(quantity: string) {
    const quantityInput = this.page.locator(
      'div[class*="NumberInput-module__root"] input'
    );

    await expect(quantityInput).toHaveValue(quantity);
  }

  async increaseProductQuantity() {
    const incrementButton = this.page.locator(
      'button[class*="NumberInput-module__increment"]'
    );

    await expect(incrementButton).toBeVisible();
    await incrementButton.click();
  }

  async decreaseProductQuantity() {
    const decrementButton = this.page.locator(
      'button[class*="NumberInput-module__decrement"]'
    );

    await expect(decrementButton).toBeVisible();
    await decrementButton.click();
  }

  async removeProductFromCart() {
    const deleteButton = this.page.locator(
      'svg[class*="DeleteProductButton_deleteButton"]'
    );

    await expect(deleteButton).toBeVisible();
    await deleteButton.click();

    const confirmButton = this.page.getByRole('button', {
      name: 'Так',
      exact: true,
    });

    await expect(confirmButton).toBeVisible();
    await confirmButton.click();
  }

  async expectCartEmpty() {
    await expect(
      this.page.getByText(/ваш кошик порожній/i)
    ).toBeVisible();
  }
}
