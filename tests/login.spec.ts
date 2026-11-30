import { test, expect } from "@playwright/test";
import { login } from "../pages/Login";
import users from "../test-data/users.json";

// Positive test
test("Test 01: Successful login", async ({ page }) => {
    await login(page, users.validUsername, users.validPassword);

    await expect(page).toHaveURL(/inventory.html/);
});

// Negative test
test("Test 03: Empty username", async ({ page }) => {
    await login(page, users.emptyUsername, users.validPassword);

    await expect(page.locator('[data-test="error"]'))
        .toContainText("Username is required");
});

// Positive test
test("Test 05: Successful logout", async ({ page }) => {
    await login(page, users.validUsername, users.validPassword);

    await page.locator("#react-burger-menu-btn").click();
    await page.locator("#logout_sidebar_link").click();

    await expect(page.locator('[data-test="login-button"]'))
        .toBeVisible();
});