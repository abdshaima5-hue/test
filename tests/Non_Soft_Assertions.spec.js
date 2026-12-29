import{test,expect} from '@playwright/test'

test('Non and soft Assertions',async({page})=>{
    await page.goto("https://seleniumbase.io/demo_page")

    const checkbox=page.locator('#checkBox2')
    await checkbox.check()
    await expect.soft(checkbox).toBeChecked()

    const value=page.locator('//h1[normalize-space()="Demo Page"]')
    await expect(value).toContainText('Demo')

    const link=page.locator('#myLink1')
    await expect(link).toHaveAttribute('href','https://seleniumbase.com')
    const links =await page.locator('a');
    await expect(links).toHaveCount(7)
    const selectdropdown=await page.locator('#mySelect')
    await expect(selectdropdown).toHaveClass('selectClass')
})