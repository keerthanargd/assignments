//There are two different types of XPath locators available.
//1. Absolute XPath (The XPath starts from the root element, and it is always going to begin with a single forward slash. For example: /html/body/div)
//2. Relative XPath (The XPath starts from the current element, and it is always going to begin with a double forward slash. For example: //div[@id='example'])

// Playwright supports Relative XPath

//XPath Locator Syntaxes

//Syntax 1: //tagname[@attribute="attribute-value"]
//Syntax 2: //tagname[text()="text-value"]

//Syntax 3: //tagname[contains(@attribute, "attribute-value")]
//Syntax 4: //tagname[contains(text(),"text-value")]

//Syntax 5: //tagname[starts-with(@attribute,"attribute-value")]
//Syntax 6: //tagname[starts-with(text(),"text-value")]

//Syntax 7: //tagname[@attribute1="attribute-value" and @attribute2="attribute-value2" and text()="text-value"]
import { test, expect } from '@playwright/test';

test('XPath Locator example', async ({ page }) => {

    //Navigate to the ParabankL home page.
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    //Locate the 'Logo' image by using syntax 1.
    await page.locator('//img[@title="ParaBank"]');

    //Locate the 'caption' element by using syntax 2.
    await page.locator('//p[text()="Experience the difference"]');

    //Locate the 'Logo' image by using syntax 3.
    await page.locator('//img[contains(@src,"images/logo.gif")]');

    //Locate the 'caption' element by using syntax 4.
    await page.locator('//p[contains(text(),"Experience ")]');
    //syntax 5
    await page.locator('//img[starts-with(@src,"images/logo.gif")]');
    //syntax 6
    await page.locator('//p[starts-with(text(),"Experience ")]');







    //advance xpath examples:
    //solution -->service
    //li[text()="Solutions"]/following-sibling::li[2]/child::a[text()="Services"]
    // top panel -->services
    //form 1
    //div[@id="topPanel"]/following-sibling::div[@id="headerPanel"]/child::ul[@class="leftmenu"]/child::li[3]/child::a[text()="Services"]
    //form 2
    //div[@id="topPanel"]/following-sibling::div[@id="headerPanel"]//a[text()="Services"]


});