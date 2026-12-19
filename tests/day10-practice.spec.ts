import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
});

test("TC_001 - Successful login", async ({ page }) => {
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('.title')).toHaveText('Products');
});


test("TC_002 - Successful login", async ({ page }) => {
  await page.locator('//input[@id="user-name"]').fill('standard_user');
  await page.locator('//input[@id="password"]').fill('secret_sauce');
  await page.locator('//input[@id="login-button"]').click();

  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.locator('//span[text()="Products"]')).toBeVisible();
});

test("TC_003 - Successful login", async ({ page }) => {
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory.html/);
  await expect(page.getByText('Products')).toBeVisible();
});

test('TC_004: Login, add Backpack to cart, and verify', async ({ page }) => { 

  // Login
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Add Backpack to cart
  await page.locator('#add-to-cart-sauce-labs-backpack').click();
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // Open cart and verify Backpack is there
  await page.locator('.shopping_cart_link').click();
  await expect(page).toHaveURL(/cart.html/);
  await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
});