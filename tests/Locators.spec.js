//Locators -To identify the element on webpage called Locators
//1.css
//X-path

//------------methods---------------
//vaishalimore
//Vaisha@123

//await page.locator('locator').click();-------------approch1
//await.page.click('locator');-------apporch2


//const {test,expect}=require('@playwright/test')
import { test,expect } from "@playwright/test";
test('Locators',async ({page})=> {
   await page.goto("https://demoblaze.com/index.html");//launch url

  // await page.locator('id=login2').click();
   await page.click('id=login2')//click login button

   //await page.locator('id=loginusername').fill("vaishali");
   await page.fill('id=loginusername','vaishalimore');//fill the username
   //await.page.type('id=loginusername');

   await page.locator('id=loginpassword').fill("Vaisha@123");//fill password

   await page.click("//button[text()='Log in']");//click login button

   //verify vaishalimore
   const loginname=await page.locator("//a[text()='Welcome vaishalimore']");
   await expect(loginname).toBeVisible();

   await page.close();
   
    
})