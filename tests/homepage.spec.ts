import { test, expect } from '@playwright/test';
const homepageUrl = process.env.TOOLSHOP_URL || 'https://practicesoftwaretesting.com/';



test('Toolshop homepage opens successfully', async ({ page }) => {
  const response = await page.goto(homepageUrl);
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(/Practice Software Testing/i);
});
test('check homepage response', async ({ page }) => {

  const response = await page.goto(homepageUrl);

  console.log('Status:', response?.status());

  console.log('Page Title:', await page.title());

  console.log('URL:', page.url());

});