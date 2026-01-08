const {test,expect}=require('@playwright/test')
test('handleRadiocheckbox',async({page})=>{

    //launch url

  await page.goto('https://testautomationpractice.blogspot.com/')


    //radio buttons 
    //Asserations
    await page.locator("//input[@id='male']").check();//male checked already
    //await page.check("//input[@id='male']");

    //apporch 1-----if chacked then pass and if not then failed
    await expect(await page.locator("//input[@id='male']")).toBeChecked();
    //apporch2--if checked then return true and if not then false
    await expect(await page.locator("//input[@id='male']").isChecked()).toBeTruthy();//passed

    await expect(await page.locator("//input[@id='female']").isChecked()).toBeFalsy();//passed bcz its not checked and give falsy


    await page.waitForTimeout(5000);//pausing code


})