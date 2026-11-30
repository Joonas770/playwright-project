import { test, expect } from "@playwright/test";
import { login } from "../pages/Login";
import users from "../test-data/users.json";

// Positive test
test("Test 01: Successful login", async ({ page }) => {
    await login(page, users.validUsername, users.validPassword);

    await expect(page).toHaveURL(/inventory.html/);

});

// Negative tests
test("Test 02: Invalid password", async ({ page }) => {

    await login(page, users.validUsername, users.invalidPassword);

    await expect(page.locator('[data-test="error"]'))
        .toContainText("Username and password do not match");

});

test("Test 03: Invalid username", async ({ page }) => {

    await login(page, users.invalidUsername, users.validPassword);

    await expect(page.locator('[data-test="error"]'))
        .toContainText("Username and password do not match");

});

test("Test 04: Empty username", async ({ page }) => {

    await login(page, users.emptyUsername, users.validPassword);

    await expect(page.locator('[data-test="error"]'))
        .toContainText("Username is required");

});

test("Test 05: Empty password", async ({ page }) => {

    await login(page, users.validUsername, users.emptyPassword);

    await expect(page.locator('[data-test="error"]'))
        .toContainText("Password is required");

});

test("Test 06: Locked-out user", async ({ page }) => {

    await login(page, users.lockedUsername, users.validPassword);

    await expect(page.locator('[data-test="error"]'))
        .toContainText("Sorry, this user has been locked out");

});