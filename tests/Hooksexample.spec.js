import { test, expect } from "@playwright/test"

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.google.com/')
})

test.afterEach(async ({ page }) => {
    await page.close();
})

test('Verify title', async ({ page }) => {
    const title = await page.title();
    expect(title).toBe('Google')
})

test('Verify url', async ({ page }) => {
    await expect(page).toHaveURL('https://www.google.com/')
})