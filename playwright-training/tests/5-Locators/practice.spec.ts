//flipkart

import {test} from '@playwright/test';


test ('flipkart sample 1', async({page})=>{
await page.goto('https://www.flipkart.com/')
await page.locator('//div[text()="Fashion"]').click();
await scrollIntoViewIfNeeded();
await page.locator('//div[text()="Kurta sets "]').click();
await page.locator('//div[@data-id="SWDHGHAXGFDPEZYW"]').click();
const [newTab] = await Promise.all([
    page.context().waitForEvent('page'),
    //page.getByText('iPhone').first().click()
]);
await newTab.waitForLoadState();
await newTab.getByText('Add to Cart').click();

})








