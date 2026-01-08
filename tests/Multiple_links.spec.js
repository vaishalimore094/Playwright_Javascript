//capture links----------------------------------------

const{test,expect}=require('@playwright/test');
test('Multiple links',async({page})=>{
    await page.goto('https://demoblaze.com/index.html')
    const links=await page.$$('a');
    for(const link of links)
    {
      const linktext=await link.textContent();
      console.log(linktext);

      
    }
    /* PRODUCT STORE
Home (current)
Contact
About us
Cart
Log in
Log out

Sign up
 Previous
Next

CATEGORIES
Phones
Laptops
Monitors
*/


    //capture all product name from webpage
    page.waitForSelector("//div[@id='tbodyid']//div//h4/a");
   const products= await page.$$("//div[@id='tbodyid']//div//h4/a");
    for(const product of products)
    {
      const productName=await product.textContent();
      console.log(productName);
    }
    /*----output---------

    Samsung galaxy s6
Nokia lumia 1520
Nexus 6
Samsung galaxy s7
Iphone 6 32gb
Sony xperia z5
HTC One M9
Sony vaio i7*/
   
})