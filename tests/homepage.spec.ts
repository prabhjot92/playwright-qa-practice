import { test, expect } from '@playwright/test';



test('Toolshop homepage opens successfully', async ({ page }) => {
  const response = await page.goto('https://practicesoftwaretesting.com/');
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(/Practice Software Testing/i);
  await page.pause();
});
test('check visibility of sign in button', async ({ page }) => {
  await page.goto('https://practicesoftwaretesting.com/');
  await expect(page.getByRole("link", { name: "Sign in"  , exact :true})).toBeVisible();
})