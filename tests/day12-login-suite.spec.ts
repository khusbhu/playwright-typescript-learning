import { test, expect } from "@playwright/test";

test.describe("SauceDemo Login Test Suite", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto("https://www.saucedemo.com/");
    });

    test("TC_001 - Verify valid login", async ({ page }) => {

        await page.getByPlaceholder("Username")
            .fill("standard_user");

        await page.getByPlaceholder("Password")
            .fill("secret_sauce");

        await page.getByRole("button", { name: "Login" })
            .click();

        await expect(page).toHaveURL(/inventory.html/);
    });

    test("TC_002 - Verify invalid password", async ({ page }) => {

        await page.getByPlaceholder("Username")
            .fill("standard_user");

        await page.getByPlaceholder("Password")
            .fill("wrong_password");

        await page.getByRole("button", { name: "Login" })
            .click();

        await expect(page.locator('[data-test="error"]'))
            .toContainText("Username and password do not match");
    });

    test("TC_003 - Verify empty credentials", async ({ page }) => {

        await page.getByRole("button", { name: "Login" })
            .click();

        await expect(page.locator('[data-test="error"]'))
            .toContainText("Username is required");
    });

    test.afterEach(async ({}, testInfo) => {

        console.log(`Test Name: ${testInfo.title}`);
        console.log(`Test Status: ${testInfo.status}`);

    });

});