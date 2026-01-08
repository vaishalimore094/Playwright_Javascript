const {test,expect}=require('@playwright/test')

test('built in locator',async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder('Username').fill("Admin");//Enter username
    await page.getByPlaceholder('Password').fill("admin123")//Enter Password

  //page.getByRole() --role any like button click

   await page.getByRole('button',{type:'submit'}).click();
   await page.locator("//h6[normalize-space()='PIM']").click();

   await page.waitForTimeout(5000);

})