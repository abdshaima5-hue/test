//@ts-check
const{test,expect}=require("@playwright/test")

test('Handling Nested Iframes',async({page})=>{
    await page.goto('https://the-internet.herokuapp.com/nested_frames')

    const MainFrame=page.frameLocator('[name="frame-top"]')
    const LeftFrame=await MainFrame.frameLocator('[name="frame-left"]').locator('body').textContent()


    const MiddelFrame=await MainFrame.frameLocator('[name="frame-middle"]').locator('body').textContent()

    const RightFrame=await MainFrame.frameLocator('[name="frame-right"]').locator('body').textContent()

    console.log(RightFrame)
    expect(LeftFrame).toContain('LEFT')
    await page.waitForTimeout(10000)
})