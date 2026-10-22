import {test,expect} from '@playwright/test'

test('alerts validation' ,async ({page})=>{
 await page .goto('https://demoqa.com/alerts');

 // 2. Wait for Page-load
const alertsPageHeader = await page.locator('//h1[text()="Alerts"]');
await expect(alertsPageHeader).toBeVisible();

// 3. Locate alert buttons
const informationAlertButton = await page.locator('//button[@id="alertButton"]');
const confirmationAlertButton = await page.locator('//button[@id="confirmButton"]');
const promptAlertButton = await page.locator('//button[@id="promtButton"]');

await page.once('dialog', async alert1=>{
    console.log(await alert1.message());
    await alert1.accept();
})
await informationAlertButton.click();

await page.once('dialog', async alert2=>{
    console.log(await alert2.message());
await alert2.accept();
})
await confirmationAlertButton.click();

await page.once('dialog' ,async alert3=>{
    console.log(await alert3.message());
    await alert3.accept("playwright");
})
await promptAlertButton.click();

await page.screenshot({path: 'screenshots/alerts.png' , fullPage:true});
})