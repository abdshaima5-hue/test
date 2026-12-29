//@ts-check
const{test,expect}=require("@playwright/test")
test('Multiple Select Values from Dropdown',async({page})=>{
    await page.goto('https://chercher.tech/practice/practice-dropdowns-selenium-webdriver')
await page.locator('//select[@id="second"').selectOption(['Pizza','Burger','Donut'])

}
)