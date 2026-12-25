import { test, expect } from "@playwright/test";

test("Verify products sorted by price - Low to High", async ({ page }) => {

    await page.goto("https://www.saucedemo.com/");

    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();

    const priceElements = page.locator(".inventory_item_price");

    await expect(priceElements).toHaveCount(6);

    const originalPrices = await priceElements.allTextContents();

    const expectedPrices = originalPrices
        .map(price => Number(price.replace("$", "")))
        .sort((a, b) => a - b);

    await page.locator(".product_sort_container")
        .selectOption({ label: "Price (low to high)" });

    await expect.poll(async () => {

        const actualPrices = await priceElements.allTextContents();

        return actualPrices.map(
            price => Number(price.replace("$", ""))
        );

    }).toEqual(expectedPrices);

    console.log("Expected sorted prices:", expectedPrices);

});