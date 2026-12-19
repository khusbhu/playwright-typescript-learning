import { test, expect } from "@playwright/test";

test("TC_001 - Verify page title", async ({ page }) => {

    // Navigate to SauceDemo
    await page.goto("https://www.saucedemo.com");
    // Verify page title
    await expect(page).toHaveTitle("Swag Labs");

});

test("TC_002 - Verify page URL", async ({ page }) => {

    // Navigate to SauceDemo
    await page.goto("https://www.saucedemo.com");
    // Verify page URL
    await expect(page).toHaveURL("https://www.saucedemo.com");

});

test("TC_003 - Verify incorrect page title", async ({ page }) => {

    // Navigate to SauceDemo
    await page.goto("https://www.saucedemo.com");
    // Verify an incorrect title
    await expect(page).toHaveTitle("Amazon");

});

test("TC_004 - Verify login button visibility", async ({ page }) => {

    // Navigate to SauceDemo
    await page.goto("https://www.saucedemo.com");
    // Verify login button is visible
    await expect(
    page.getByRole("button", { name: "Login" })
    ).toBeVisible();
});


// import { test, expect } from "@playwright/test";

// test.beforeEach(async ({ page }) => {
//     await page.goto("https://www.saucedemo.com/");
// });

// test("TC_001 - Verify page title", async ({ page }) => {
//     await expect(page).toHaveTitle("Swag Labs");
// });

// test("TC_002 - Verify page URL", async ({ page }) => {
//     await expect(page).toHaveURL("https://www.saucedemo.com/");
// });

// test("TC_003 - Verify incorrect page title", async ({ page }) => {
//     await expect(page).not.toHaveTitle("Amazon");
// });

// test("TC_004 - Verify login button visibility", async ({ page }) => {
//     await expect(
//         page.getByRole("button", { name: "Login" })
//     ).toBeVisible();
// });