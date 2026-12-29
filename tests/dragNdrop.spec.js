//@ts-check
const {test,expect}=require("@playwright/test")
test('drag and drop tutorial',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/drag_and_drop')
    const sourceElement =page.locator('//div[@id="column-a"]').hover();
    await page.mouse.down();
    const targetElement =page.locator('//div[@id="column-b"]').hover();
await page.mouse.up();
    //await sourceElement.dragTo(targetElement);
    await page.waitForTimeout(10000);
})