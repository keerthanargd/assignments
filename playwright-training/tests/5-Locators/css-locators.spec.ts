//CSS Locator => Locating the element by using CSS properties of the element

//Syntax : await page.locator('css-selector')
//css-selector => The CSS selector of the element

//syntax-1--tagname#id
//syntax-2--tagname.class
//syntax-3--tagname[attribute='value']
//syntax-4--tagname[attribute*='value']---*matching in middle
//syntax-5--tagname[attribute^='value']---^starts with
//syntax-6--tagname[attribute$='value']---$ends with
//syntax-7--tagname[attribute='value'][attribute='value'][attribute='value']

//await page.locator(textarea#ti6dpd)
//await page.locator(textarea.gLFyf)
//await page.locator([id='ti6dpd'])
//await page.locator(a[href*="howsearchworks"])
//await page.locator(a[href^="https://google.com/search"])
//await page.locator(a[href$="howsearchworks/?fg=1"])
//await page.locator([id='ti6dpd'][name='q'][aria-controls='Alh6id'])
import { test, expect } from '@playwright/test';

test('example testcase for google' , async ({page})=>{

    await page.goto('https://www.google.com');

     //Locate the 'Google search' text box by using syntax 1. 
   await page.locator('textarea#ti6dpd');

    //Locate the 'Google search' text box by using syntax 2. 
   await page.locator('textarea.gLFyf');

    //Locate the 'Google search' text box by using syntax 3. 
   await page.locator('textarea[aria-label="Search"]');

    //Locate the "How search works" link by using syntax 3. 
   await page.locator('a[href*="https://google.com/search/howsearchworks/?fg=1"]');

    //Locate the "How search works" link by using syntax 4. 
    await page.locator('a[href*="howsearchworks"]');

    //Locate the "How search works" link by using syntax 5. 
    await page.locator('a[href^="https://google.com/search"]');

    //Locate the "How search works" link by using syntax 6. 
  await page.locator('a[href$="howsearchworks/?fg=1"]');

    //Locate the 'Google search' text box by using syntax 7. 
    await page.locator('[id="ti6dpd"][name="q"][aria-controls="Alh6id"]').fill("keerthana");

});



