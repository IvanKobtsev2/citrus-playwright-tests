
import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('home page opens successfully', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.open();
  await page.pause();
  await homePage.expectLoaded();
});
