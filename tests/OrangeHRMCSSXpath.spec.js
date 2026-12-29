import { test, expect } from '@playwright/test';

test('OrangeHRM CSS Xpath Demo', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.locator('css=input[placeholder="Username"]').fill('Admin');    // CSS
  await page.locator('//input[@name="password"]').fill('admin123');     // XPath
  await page.getByRole('button', { name: 'Login' }).click();

  await page.locator('.oxd-userdropdown-tab').click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();

  await expect(page).toHaveURL(/auth\/login/);
});