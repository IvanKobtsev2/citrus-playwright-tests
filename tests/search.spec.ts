
import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchPage } from '../pages/SearchPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

test.describe('Search tests', { tag: '@search' }, () => {

  test('user can search for Samsung', { tag: '@search-Samsung', }, async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    await homePage.open();
    await searchPage.searchProduct('Samsung');
    await searchPage.expectSearchResults('Samsung');
  });

  test('user can search for iPhone', { tag: '@search-iPhone', }, async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    await homePage.open();
    await searchPage.searchProduct('iPhone');
    await searchPage.expectSearchResults('iPhone');
  });

  test('user can search for a non-existent product', { tag: '@search-non-ex pr', }, async ({ page }) => {
    const homePage = new HomePage(page);
    const searchPage = new SearchPage(page);

    await homePage.open();
    await searchPage.searchProduct('XYZQWERTY987654');
    await searchPage.expectNoSearchResults();
  });

  test('user can open a product page', { tag: '@search-open-product' }, async ({ page }) => {
  const homePage = new HomePage(page);
  const searchPage = new SearchPage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  await homePage.open();
  await searchPage.searchProduct('Samsung');
  await productPage.openFirstProduct('Samsung');
  await productPage.expectProductPageOpened('Samsung');
  await productPage.expectProductPriceVisible();
  await productPage.addToCart();
  await productPage.confirmAddToCart();
  
  await cartPage.expectProductInCart('Samsung');
  await cartPage.expectProductQuantity('1');
  
  await cartPage.increaseProductQuantity();
  await cartPage.expectProductQuantity('2');
  
  await cartPage.decreaseProductQuantity();
  await cartPage.expectProductQuantity('1');
  
  await cartPage.removeProductFromCart();
  await cartPage.expectCartEmpty();
  
  await expect(page).not.toHaveURL('https://citrus.ua/');
});

});
