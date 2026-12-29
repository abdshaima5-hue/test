//@ts-check
const{test,expect}=require("@playwright/test")
test('Handling Select Based Dropdown',async({page})=>
{
    await page.goto('https://www.saucedemo.com/');
    await page.locator('//input[@id="user-name"]').fill('standard_user');
    await page.locator('//input[@id="password"]').fill('secret_sauce');
    await page.locator('//input[@id="login-button"]').click();
   
   await page.locator('//select[@aria-label="Sort products"]').selectOption('Name(Z to A)');
   await page.waitForTimeout(10000);




}



)