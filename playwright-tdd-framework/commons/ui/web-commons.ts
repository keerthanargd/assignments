import type { Page } from '@playwright/test'
import { expect } from '@playwright/test'

import config from '../../config/config.json' with {type: 'json'};

export class WebCommons {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async launchapplication() {
        await this.page.goto(config.web.url);
        await expect(this.page).toHaveTitle(config.web.title);
    }
    async element(locator: string) {
        return this.page.locator(locator);
    }
    async click(locator: string) {
        const element = await this.element(locator);
        await element.click();
    }
    async type(locator: string, text: string) {
        const textbox = await this.element(locator);
        await textbox.clear();
        await textbox.fill(text);
    }
    async scrolltoelement(locator: string) {
        const element = await this.element(locator);
        await element.scrollIntoViewIfNeeded();
    }
    async dbclick(locator: string) {
        const element = await this.element(locator);
        await element.dblclick();
    }
    async rightclick(locator: string) {
        const element = await this.element(locator);
        await element.click({ button: 'right' });
    }
    async forceclick(locator: string) {
        const element = await this.element(locator);
        await element.click({ force: true });
    }
    async mousehover(locator: string) {
        const element = await this.element(locator);
        await element.hover();
    }
    async selectoption(locator: string, option: string) {
        const element = await this.element(locator);
        await element.selectOption(option);
    }
    async gettext(locator: string): Promise<string | null> {
        const element = await this.element(locator);
        return await element.textContent();
    }
    async getAttributevalue(locator: string, attribute: string): Promise<string | null> {
        const element = await this.element(locator);
        return await element.getAttribute(attribute);
    }
    async checkbox(locator: string, status: boolean) {//false
        const element = await this.element(locator);
        const ischecked = await element.isChecked();//true

        if (ischecked !== status) {
            await element.check();//--it will deselect the checkbox
        }
    }
    async isDisplayed(locator: string): Promise<boolean> {
        const element = await this.element(locator);
        return await element.isVisible();
    }
    async isDisappeared(locator: string): Promise<boolean> {
        const element = await this.element(locator);
        return await element.isHidden();
    }
    async fileupload(locator: string, filepath: string) {
        const element = await this.element(locator);
        await element.setInputFiles(filepath);
    }
    async takeScreenshoot(screenshotname: string) {

        await this.page.screenshot({ path: `./test-results/screenshots/${screenshotname}.png` });
    }
    async fullpagescreenshot(screenshotname: string) {
        await this.page.screenshot({ path: `./test-results/screenshots/${screenshotname}.png`, fullPage: true });
    }
    async elementscreenshot(locator: string, screenshotname: string) {
        const element = await this.element(locator);
        await this.page.screenshot({ path: `./test-results/screenshots/${screenshotname}.png` });
    }
    async handleAlert(action: string, prompttext?: string) {
        this.page.on('dialog', async dialog => {
            if (action.toLowerCase() === 'accept') {
                await dialog.accept(prompttext);
            }
            if (action.toLowerCase() === 'dismiss') {
                await dialog.dismiss();
            }
        })

    }
    async insideframe(framelocator: string, elementlocator: string): Promise<any> {
        const frame = await this.page.frameLocator(framelocator);
        return await frame.locator(elementlocator);

    }
    async compareValues(value: any, value2: any) {
        await expect(value).toBe(value2);
    }
    async containsvalue(value: any, value2: any) {
        await expect(value).toContain(value2);
    }

}