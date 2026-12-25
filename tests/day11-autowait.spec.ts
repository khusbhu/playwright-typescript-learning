import { test, expect } from "@playwright/test";

test("TC_001 - Verify auto-waiting for dynamic elements", async ({ page }) => {

    await page.goto(
        "https://the-internet.herokuapp.com/dynamic_loading/1"
    );

    const startButton = page.getByRole("button", { name: "Start" });

    const result = page.locator("#finish");

    // Verify result is initially hidden
    await expect(result).toBeHidden();

    // Start loading
    await startButton.click();

    console.log("Loading started");

    // Wait until the result becomes visible
    await expect(result).toBeVisible({ timeout: 15000 });

    // Verify the result text
    await expect(result).toHaveText("Hello World!");

    console.log("Dynamic element verified successfully");

});