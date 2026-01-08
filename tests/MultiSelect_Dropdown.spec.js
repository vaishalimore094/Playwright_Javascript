const{test,expect}=require('@playwright/test')
test("Handle multiselectDropdown",async({page})=>{
    //Launch URl
     await page.goto('https://testautomationpractice.blogspot.com/');

//select multiple options from multi select dropdown

       //await page.selectOption('#colors',['Blue','Red','Yellow'])//----------select colors in UI
      
//Asseration
//1.check number of options in dropdown
      //const options=await page.locator('#colors option')
     // await expect(options).toHaveCount(7);//only passes seen not selected anything

//2.check number of options in dropdown 
       // const options1=await page.$$('#colors option')
        //console.log("number of options count",options1.length);//number of options count 7
        // await expect(options1.length).toBe(7);//passesd
//3.to check presence of value in the dropdown  
const content=await page.locator('#colors').textContent()
await expect(content.includes('Blue')).toBeTruthy();//if blue present then its true then its passed  
await expect(content.includes('pixsmn')).toBeTruthy();  //failed due to not present colour 
await expect(content.includes('pixsmn')).toBeFalsy();//pasesd due to not present but used falsy
           

      await page.waitForTimeout(5000);
})