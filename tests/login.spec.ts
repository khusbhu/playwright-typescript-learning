import { test, expect } from "@playwright/test";

test("Verify successful login using CSS locators", async ({ page }) => {

    // Navigate to the application
    await page.goto("https://www.saucedemo.com/");

    // Enter username
    await page.locator("#user-name").fill("standard_user");

    // Enter password
    await page.locator("#password").fill("secret_sauce");

    // Click Login button
    await page.locator("#login-button").click();

    // Verify successful login
    await expect(page).toHaveURL(/inventory\.html$/);

    // Verify Products heading
    await expect(page.getByText("Products", { exact: true })).toBeVisible();

});

test("Verify successful login using user-facing locators", async ({ page }) => {

    await page.goto("https://www.saucedemo.com/");

    await page.getByPlaceholder("Username").fill("standard_user");

    await page.getByPlaceholder("Password").fill("secret_sauce");

    await page.getByRole("button", { name: "Login" }).click();

    await expect(page).toHaveURL(/inventory\.html$/);

    await expect(
        page.getByText("Products", { exact: true })
    ).toBeVisible();

});