import { test, expect } from "@playwright/test";

test.describe("Web Element Handling", () => {

    test.beforeEach(async ({ page }) => {

        await page.goto(
            "https://www.selenium.dev/selenium/web/web-form.html"
        );

    });

    test("TC_001 - Verify text input", async ({ page }) => {

    const textBox = page.getByLabel("Text input", {
        exact: true
    });

    await expect(textBox).toBeVisible();

    await expect(textBox).toBeEditable();

    await textBox.fill("Playwright Automation");

    await expect(textBox).toHaveValue("Playwright Automation");

    const actualValue: string = await textBox.inputValue();

    console.log("Entered value:", actualValue);

    await textBox.clear();

    await expect(textBox).toHaveValue("");

});

test("TC_002 - Verify checkbox", async ({ page }) => {

    const checkbox = page.getByLabel("Default checkbox");

    await expect(checkbox).toBeVisible();

    await expect(checkbox).not.toBeChecked();

    // Select checkbox
    await checkbox.check();

    await expect(checkbox).toBeChecked();

    console.log("After selection:", await checkbox.isChecked());

    // Deselect checkbox
    await checkbox.uncheck();

    await expect(checkbox).not.toBeChecked();

    console.log("After deselection:", await checkbox.isChecked());

});

test("TC_003 - Verify radio button", async ({ page }) => {

    const firstRadio = page.getByLabel("Checked radio");

    const secondRadio = page.getByLabel("Default radio");

    // Verify initial state
    await expect(firstRadio).toBeChecked();

    await expect(secondRadio).not.toBeChecked();

    // Select second radio button
    await secondRadio.check();

    // Validate both radio buttons
    await expect(secondRadio).toBeChecked();

    await expect(firstRadio).not.toBeChecked();

    console.log("First radio:", await firstRadio.isChecked());

    console.log("Second radio:", await secondRadio.isChecked());

});

test("TC_004 - Verify dropdown selection", async ({ page }) => {

    const dropdown = page.getByLabel("Dropdown (select)");

    await expect(dropdown).toBeVisible();

    // Select by label
    await dropdown.selectOption({ label: "Two" });

    await expect(dropdown).toHaveValue("2");

    console.log("Selected value:", await dropdown.inputValue());

    // Select by value
    await dropdown.selectOption({ value: "3" });

    await expect(dropdown).toHaveValue("3");

    // Select by index
    await dropdown.selectOption({ index: 1 });

    await expect(dropdown).toHaveValue("1");

});

});