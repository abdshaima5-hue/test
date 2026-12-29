//@ts-check
const{test,expect}=require("@playwright/test")
test.skip('Single File Upload',async({page})=>
{
    await page.goto('https://west-wind.com/wconnect/wcscripts/fileupload.wwd');
 await page.locator('//input[@id="upload"]').setInputFiles('C:/Users/abdsh/Downloads/playwright.jpeg')
   
   await page.waitForTimeout(10000);
}
)

test('Multi File Upload',async({page})=>
{
    await page.goto('https://west-wind.com/wconnect/wcscripts/fileupload.wwd');
 await page.locator('//input[@id="upload"]').setInputFiles(['C:/Users/abdsh/Downloads/playwright.jpeg','C:/Users/abdsh/Downloads/Vector (1).jpg'])
    await page.waitForTimeout(10000);
  
 await page.locator('//input[@id="upload"]').setInputFiles([])


   await page.waitForTimeout(10000);
}
)



test.skip('buffer File Upload',async({page})=>
{
    await page.goto('https://west-wind.com/wconnect/wcscripts/fileupload.wwd');
 await page.locator('//input[@id="upload"]').setInputFiles({
    name:'Playwright.txt',
    mimeType:'text/Plain',
    buffer: Buffer.from('this is a test ')

 })
   
   await page.waitForTimeout(10000);
}
)