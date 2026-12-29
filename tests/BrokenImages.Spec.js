// @ts-check
const {test,expect}=require("@playwright/test")
test('find Broken Image Test',async({page})=>{
    //Navigate to the Web Page 
    await page.goto('https://the-internet.herokuapp.com/broken_images')
    //Enable Network Incription 
    await page.route('**/*',(route)=>{
        route.continue().catch(()=>{});
      

    });
// Use Page.evaluate to identify the images and count Broken Image 
const brokenImages=await page.evaluate(async()=>{

    const images=Array.from(document.querySelectorAll('img'));
    const brokenImagesList=[];
    for(const image of images ){
        const response =await fetch(image.src,{method :'HHAD'}).catch(()=>null);
        if(!response ||response.status !==200){
            brokenImagesList.push(image.src)
        }
    }return brokenImagesList; 

})//Print Broken Images Details 
console.log('Total Broken Images : ${brokenImages.length}');
console.log("broken Images Names :");
for(const src of brokenImages){
    console.log(src)
}
await page.waitForTimeout(10000)
})