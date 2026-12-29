import { test, expect } from '@playwright/test'

const URL = 'https://opensource-demo.orangehrmlive.com'

// fail: متوقع إنه يفشل (العنوان غلط عن قصد)
test('fail example', async ({ page }) => {
    test.fail()
    await page.goto(URL)
    await expect(page).toHaveTitle('Google')
})

// skip: بيتخطاه
test.skip('skip example', async ({ page }) => {
    await page.goto(URL)
})

// fixme: خربان وبدو تصليح، ما بيشتغل
test.fixme('fixme example', async ({ page }) => {
    await page.goto(URL)
    await page.locator('#wrong-id').click()
})

// only: 
// test.only('only example', async ({ page }) => {
//     await page.goto(URL)
//     await expect(page).toHaveTitle('OrangeHRM')
// })

// slow: المهلة بتصير 90 ثانية بدل 30
test('slow example', async ({ page }) => {
    test.slow()
    await page.goto(URL)
    await expect(page).toHaveURL(/auth\/login/)
})