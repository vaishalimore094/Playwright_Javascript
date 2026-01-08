
//Dropdown------------
//by using label
//by using value 
//by using index
const{test,expect}=require('@playwright/test')
test("handle dropdown",async({page})=>{

    //Launch URL
    await page.goto('https://testautomationpractice.blogspot.com/')

    //multiple ways to handle dropdown

    //1.selectOption({label:'selectvisible text'})---------//label And visible text-----imp

                // await page.locator("//select[@id='country']").selectOption({label:'India'})

    //2.selectOption({'selectvalue/visible text'})---------// visible text

               //await page.locator("//select[@id='country']").selectOption('India');

     //3.selectOption({value:'selectvalue'})---------//value And visible text

               // await page.locator("//select[@id='country']").selectOption({value:'uk'});
     
     //4.selectOption({index:'indexvalue'})---------//index And indexvalue

              //await page.locator("//select[@id='country']").selectOption({index:2});   
              
              //4.option of shotcut
            //  await page.selectOption("#country",'India');//by using text only

//Asserations------------------------

    //1.check number of optiond in dropdown----apporch1
            //const options= await page.locator('#country option')
            //await expect(options).toHaveCount(10);//test passed only seen

     //2.chek number of options in dropdown----approch2
            //const options1=await page.$$('#country option')
           // console.log("Number of options",options1.length);//Number of options 10
           // await expect(options1.length).toBe(10); //only passed seen
        
     //3.check prense of value in the dropdown---approch1

          // const content=await page.locator('#country').textContent();//return String
           //await  expect(content.includes('India')).toBeTruthy()//only passed seen
          // await  expect(content.includes('xyz')).toBeTruthy()//only failed seen
      
    //4.check prense of value in the dropdown---approch1 using looping statement   

         // const options2=await page.$$('#country option')
         // let status=false;
          //for( const option of options2)
          //{
            //console.log(await option.textContent());//print all options
            
        // }// United States  Canada  United Kingdom Germany France Australia Japan China

            //Brazil India
       //5.check prense of value in the dropdown---approch1 using looping statement   

         /* const options2=await page.$$('#country option')
          let status=false;
          for( const option of options2)
          {
            let value=await option.textContent();
            if(value.includes('France'))
            {
                status=true;
                break;
            }
            
          }
          expect(status).toBeTruthy();//only passes seen value is present or not */
    //select option from dropdown using loop      

          const options2=await page.$$('#country option')
          
          for( const option of options2)
          {
            let value=await option.textContent();
            if(value.includes('France'))
            {
                await page.selectOption("#country",value);
                break;
            }
            
          }
        
    await page.waitForTimeout(30000);

})