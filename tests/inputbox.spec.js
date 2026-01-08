//https://testautomationpractice.blogspot.com/

//-------------------------inputbox--------------------------------
const {test,expect}=require('@playwright/test')
test('handleinputbox',async({page})=>{

  //launch URL
 await page.goto('https://testautomationpractice.blogspot.com/')

 //Asserations ----------------
 await expect(await page.locator('id=name')).toBeVisible();
 await expect(await page.locator('id=name')).toBeEmpty();
 await expect(await page.locator('id=name')).toBeEditable();
 await expect(await page.locator('id=name')).toBeEnabled();

await page.locator('id=name').fill("vaishali")//------fill name
await page.waitForTimeout(5000);//pausing code

 await page.locator('id=email').fill("Vaisha@123")//fill email
 await  page.locator('id=phone').fill("8605922082")//fill mobile number
 await page.locator("//textarea[@id='textarea']").fill("A/P-bavi,Tal-Madha,Dist-Solapur")//fill Address

})