
//checkboxex--------------check and uncheck method used

const {test,expect}=require('@playwright/test')
test("handlecheckboxes",async({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/')

    //single checkboxes
    await page.locator("//input[@id='monday']").check();//checkbox checked
    //await page.check("//input[@id='monday']")

    //Asserations
    await expect(await page.locator("//input[@id='monday']")).toBeChecked();//check it checked or not
    await expect(await page.locator("//input[@id='monday']").isChecked()).toBeTruthy();//if its checked then it passes

     
          
     // await expect(await page.locator(" //input[@id='saturday']").isChecked()).toBeTruthy();//false
     await expect(await page.locator(" //input[@id='saturday']").isChecked()).toBeFalsy();//passed


     //multiple checkboxes--------------------------------------------
     //scenerio:monday sunday and sat i want to select
       const checkboxeslocators=["//input[@id='monday']",
      "//input[@id='saturday']",
        "//input[@id='sunday']"
        ];
        for(const locator of checkboxeslocators)//select multiple checkboxes
        {
            await page.locator(locator).check();
        }
        for(const locator of checkboxeslocators)//unselect multiple checkboxes already  selected
        {
            if(await page.locator(locator).isChecked())//cheked boxes unselected condiion
            {
             await page.locator(locator).uncheck();
            }
            
        }




      await page.waitForTimeout(5000);//pausing code




})