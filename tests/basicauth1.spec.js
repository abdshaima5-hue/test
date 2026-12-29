//@ts-check
const {test, expect}=require("@playwright/test")

test('basic auth tech',async({page})=>{
    const username='admin';
    const password='admin';

    const base64Credentials=Buffer.from(`${username}:${password}`).toString('base64');

    await page.route('**/*',(route)=>{
        const headers={
            ...route.request().headers(),
            'Authorization':`Basic ${base64Credentials}`,
        };
        route.continue({headers});
    });

    await page.goto('https://the-internet.herokuapp.com/basic_auth');
    await expect(page.locator('div.example p')).toContainText('Congratulations');
        await page.waitForTimeout(10000);

})