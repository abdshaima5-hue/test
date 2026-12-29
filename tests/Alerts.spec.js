//@ts-check
const{test,expect}=require("@playwright/test")
test.skip('Simple Alert',async({page})=>
{
    await page.goto('https://chercher.tech/practice/practice-pop-ups-selenium-webdriver');

    await page.on("dialog",async(a)=>{
    console.log(await a.message)
    a.accept()

    })

    await page.locator('//input[@name="alert"]').click();
       
   await page.waitForTimeout(10000);




}



)
test.skip('Confirmation Alert',async({page})=>
{
    await page.goto('https://chercher.tech/practice/practice-pop-ups-selenium-webdriver');

    await page.on("dialog",async(b)=>{
    console.log(await b.message)
    b.dismiss()

    })

    await page.locator('//input[@name="confirmation"]').click();
       
   await page.waitForTimeout(10000);




}



)

test('Prompt Alert',async({page})=>
{
    await page.goto('https://chercher.tech/practice/practice-pop-ups-selenium-webdriver');

    await page.on("dialog",async(c)=>{
    console.log(await c.message())
    c.accept('Testing Funda Tutorial')
    expect(c.type()).toContain('Prompt')
    })

    await page.locator('//input[@name="prompt"]').click();
       
   await page.waitForTimeout(10000);




}



)