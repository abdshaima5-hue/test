//@ts-check
const{test,expect}=require("@playwright/test")
test('auto complete',async({page})=>{

const searchValue="Ch"
const selectValue="China"

    await page.goto('https://alphagov.github.io/accessible-autocomplete/examples/')
await page.locator('//input[@id="autocomplete-default"]').type(searchValue,{delay:100})
const values = page.locator('//ul[@id="autocomplete-default__listbox"]/li');
const CountValues=await values.count()
for(let i=0;i<CountValues;i++)
{
    const text = await values.nth(i).textContent();
    if (text==selectValue){
        await values.nth(i).click()
        break;
    }
}
await page.waitForTimeout(10000);

}
)