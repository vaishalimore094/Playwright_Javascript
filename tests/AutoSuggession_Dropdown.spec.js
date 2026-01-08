const{test,expect}=require('@playwright/test')
test("Handle multiselectDropdown",async({page})=>{
    //Launch URl
     await page.goto('https://www.redbus.in/');
     await page.locator("//div[contains(text(),'From')]").fill('pune')//it will take few sec of time
});