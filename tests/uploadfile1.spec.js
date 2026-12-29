//@ts-check
const{test,expect}=require("@playwright/test")
test('Upload file without input type',async({page})=>{
    await page.goto('https://easyupload.io/')
 const fileChooserPromise=page.waitForEvent('filechooser')
 await page.locator('//label[normalize-space()="Choose files"]').click();
 const fileChooser=await fileChooserPromise;
 await fileChooser.setFiles('C:/Users/abdsh/Downloads/playwright.jpeg')
 
 await page.waitForTimeout(10000);

}
)