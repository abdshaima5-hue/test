//@ts-check
const{test,expect}=require("@playwright/test")
test('Handling Iframes',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/iframe')
 const FrameArea= await page.frameLocator('#mce_0_ifr').locator('#tinymce')
 await FrameArea.fill('Tutorial by TestingFunda ')
 await expect(FrameArea).toHaveText("Tutorial by TestingFunda")
 await page.waitForTimeout(10000)
}
)