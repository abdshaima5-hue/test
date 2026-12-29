import {test,expect} from '@playwright/test'

test('Filtering Locators',async({page}) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/');
    await page.getByPlaceholder("Username").fill("Admin");
    await page.getByPlaceholder("Password").fill("admin123");
    await page.getByRole('button',{name:'Login'}).click();
   
   //filter by text 
//await page.getByRole('listitem').filter({hasText:/Leave/}).click();
//Filter by child /descendant
await page.
getByRole('listitem')
.filter({has: page.getByRole('link',{name:'Leave2'})}).click();
    
await page.waitForTimeout(10000);



})