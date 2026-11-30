import { test, expect } from '@playwright/test';
import { login } from '../pages/Login';
import products from '../test-data/products.json'


test.beforeEach(async ({ page }) => {
    await login(page)
})

test("test 10: Adding items to the shopping cart", async ({ page }) =>{
    await page.locator("#add-to-cart-sauce-labs-backpack").click();
    await page.locator("#add-to-cart-sauce-labs-bike-light").click();
    
    await page.locator(".shopping_cart_link").click()

    await expect(page.getByText(products.backpack.name)).toBeVisible();
    await expect(page.getByText(products.bikelight.name)).toBeVisible();
})

test("test 12: Verifying the shopping cart item count", async ({page}) => {
    const cart_badge = ".shopping_cart_badge"
    await page.locator("#add-to-cart-sauce-labs-backpack").click();
    await expect (page.locator(cart_badge)).toHaveText("1")

    await page.locator("#add-to-cart-sauce-labs-bike-light").click();
    await expect (page.locator(cart_badge)).toHaveText("2")

    await page.locator("#remove-sauce-labs-backpack").click();
    await expect (page.locator(cart_badge)).toHaveText("1")

})

test("test 13: Empty cart behavior", async ({page}) => {
    
    await page.locator(".shopping_cart_link").click()
    await expect(page.locator(".cart_item")).toHaveCount(0);

    await page.locator("#checkout").click()
    await expect(page).toHaveURL(/cart\.html$/)
})
