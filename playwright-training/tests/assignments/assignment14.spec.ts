// Assignment 14
// ===========

import {test , expect} from '@playwright/test';

test('test assignment 14' ,async({page}) =>{

// 1. Launch application using url (https://parabank.parasoft.com/parabank/index.htm)
await page.goto('https://parabank.parasoft.com/parabank/index.htm');
const title=await page.title();
const actualtitle="ParaBank | Welcome | Online Banking";
//console.log(title);
await expect(actualtitle).toBe(title);


// 2.verify application logo is displayed
const img=await page.getByTitle('ParaBank');
const verifyimg=img.isVisible();
const verifysrc=await img.getAttribute('src');
const expectedimgscr="images/logo.gif";
//await expect(verifysrc).toBe(expectedimgscr);


// 3.Verify application caption displayed as "Experience the difference"
const caption= page.locator('//p[@class="caption"]')
const captionverify= await caption.textContent();
const textverify="Experience the difference"
await expect(textverify).toBe(captionverify);

await expect(caption).toBe("Experience the difference");


//console.log(captionverify);
// 4.Enter invalid username
await page.getByRole('textbox', { name: 'username' }).fill("1452lk");
// 5.Enter empty Password
await page.getByRole('textbox', { name: 'password' }).fill("");
// 6.Click on login button
await page.getByRole('textbox', { name: 'Log In' }).click();
// 7.Verify the error message "Please enter a username and password."
const titleerror=await page.locator('//h1[@class="title"]').textContent();
const error=await page.locator('//h1[@class="error"]').textContent();
const actualtitleerror="Error";
const actualerror="Please enter a username and password.";
await expect(actualtitleerror).toBe(titleerror);
await expect(actualerror).toBe(error);
// 8.Click on admin page link
await page.getByRole('link', {name: 'Admin Page'}).click();
const admintitle=page.title();
const actualadmintitle="ParaBank | Administration";
await expect(actualadmintitle).toBe(admintitle);


// 9.select the option "soap" from dba mode radio button
const rad=await page.getByRole('radio', {name:'soap'});

const isElementChecked = await rad.isChecked();
if(isElementChecked==true){
    console.log("already checked");
}
else{
    await rad.check();
}

// 10.Scroll to element dropdown

// 11.Select the option web service from the dropdown
// 12.click on submit button
// 13.verify submission is successful by validating success message
// 14.Click on services page link
// 15.wait for service page
// 16.Scroll down till bookstore services table
// 17.get total rows of books store services table
// 18.get total columns of books store services table
// 19.Print table data (row wise and column wise data)

})


