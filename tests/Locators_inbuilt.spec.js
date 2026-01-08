/*•	page.getByRole() to locate by explicit and implicit accessibility attributes.
•	page.getByText() to locate by text content.
•	page.getByLabel() to locate a form control by associated label's text.
•	page.getByPlaceholder() to locate an input by placeholder.
•	page.getByAltText() to locate an element, usually image, by its text alternative.
•	page.getByTitle() to locate an element by its title attribute.
•	page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).
*/
const {test,expect}=require('@playwright/test')

test('built in locator',async({page})=>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    //page.getByAltText() to locate an element, usually image, by its text alternative.

   const logo= await page.getByAltText('company-branding')
    await expect(logo).toBeVisible();

   // page.getByPlaceholder() to locate an input by placeholder.

   await page.getByPlaceholder('Username').fill("Admin");//Enter username
  await page.getByPlaceholder('Password').fill("admin123")//Enter Password

  //page.getByRole() --role any like button click

   await page.getByRole('button',{type:'submit'}).click();

   //page.getByText() to locate by text content.

   const name=await page.locator('//p[@class="oxd-userdropdown-name"]').textContent();//username always changeing so we can use this
   await expect(await page.getByText('JoshJohn BrownDoe')).toBeVisible()


})