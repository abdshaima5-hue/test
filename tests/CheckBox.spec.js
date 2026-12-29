//@ts-check
const {test, expect}=require("@playwright/test")

test('Handling CheckBoxes ',async({page})=>{

    await page.goto('https://demoqa.com/automation-practice-form');
    
    // @ts-ignore
    await page.locator('//label[normalize-space()="Sports"]').click();
    await page.locator('//label[normalize-space()="Reading"]').click();
    await page.locator('//label[normalize-space()="Sports"]').uncheck();

    await page.waitForTimeout(10000);

})