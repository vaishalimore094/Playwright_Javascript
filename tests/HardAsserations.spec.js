
//Asserations--------------------------------------------------------------------------
//1.await expect(page).toHaveURL()	Page has a URL
//2.await expect(page).toHaveTitle()	Page has a title
//3.await expect(locator).toBeVisible()	Element is visible
//4.await expect(locator).toBeEnabled()	Element is enabled
//5.await expect(locator).toBeChecked() Checkbox /radiobutton is checked
//6.await expect(locator).toHaveAttribute()	Element has a DOM attribute
//7.await expect(locator).toHaveText()	Element matches text
//8.await expect(locator).toContainText()	Element contains text
//9.await expect(locator).toHaveValue()	Input has a value
//10.await expect(locator).toHaveCount()	List has exact number of children----imp for droupdown

const{test,expect}=require('@playwright/test')
test('AsserationTest',async({page})=>{

    //open url
    await page.goto('https://demo.nopcommerce.com/register')

    //page contains proper URl or not
    //await expect(page).toHaveURL()	--------------------Page has a URL

    await expect(page).toHaveURL('https://demo.nopcommerce.com/register')

    //page contails proper title
    //await expect(page).toHaveTitle()------------------	Page has a title

    await expect(page).toHaveTitle('nopCommerce demo store. Register')

    //webelement visible or not
    //await expect(locator).toBeVisible()   -------------	Element is visible

    const logoelement=await page.locator("//img[@alt='nopCommerce demo store']")
    await expect(logoelement).toBeVisible()

    //to check element is enalbed or not
    //await expect(locator).toBeEnabled()	--------------Element is enabled

    const searchbox=await page.locator('id=small-searchterms')
    await expect(searchbox).toBeEnabled()

    //to check radio/checkbox selected or not
    //await expect(locator).toBeChecked() Checkbox /radiobutton is checked
    //--------radiobutton----------------------------------

    const maleradiobutton=await page.locator('id=gender-male')
    await maleradiobutton.click();
    await expect(maleradiobutton).toBeChecked();

    //--------------------checkbox------------------------
     const newslettercheckbox=await page.locator('id=Newsletter')
     await expect(newslettercheckbox).toBeChecked();

     //to check attribute present or not
     //await expect(locator).toHaveAttribute()	----------Element has a DOM attribute

     const regbutton=await page.locator('id=register-button')
     await expect(regbutton).toHaveAttribute('type','submit')

     // to check element text matches
     //await expect(locator).toHaveText()	Element matches text

     await expect(await page.locator("//h1[text()='Register']")).toHaveText('Register')

    //to check element contains text
    // await expect(locator).toContainText()	Element contains text

     await expect(await page.locator("//h1[text()='Register']")).toContainText('Reg')

    //to check input value was present or not
    //await expect(locator).toHaveValue()	Input has a value
  const emailinput=await page.locator("//input[@id='Email']")
   await emailinput.fill('test@demo.com')
   await expect(emailinput).toHaveValue('test@demo.com')

   //to check droupdown options  available or not
   //await expect(locator).toHaveCount()	List has exact number of children

   
})