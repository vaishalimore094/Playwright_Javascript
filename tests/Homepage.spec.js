//required modules like import
const {test,expect}=require('@playwright/test');

//test =test block
//expect--validation
//async--javascript is asyncnization programming language,This will return promices
//await--makes the function  will wait for promisee.it will wait till the pages loaded


//load URL
test('Home Page',async ({page})=>{
   await page.goto('https://demoblaze.com/index.html');

   //capture webpage of title

 const pagetitle=page.title();
 console.log('page title is'+pagetitle);

 await expect(page).toHaveTitle('STORE');
 const pageURL=page.url();
 console.log('page url is'+pageURL);
 
 await expect(page).toHaveURL('https://demoblaze.com/index.html');
  await page.close();
 
})