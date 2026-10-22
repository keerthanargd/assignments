import {Page} from '@playwright/test'
import { WebCommons } from '../../commons/ui/web-commons.ts'
import cookiesPageElements from '../page-elements/cookies-page-elements.json' with {type: "json"};

export class CookiesPageSteps {
    page:Page;
    web:WebCommons;
    constructor(page: Page) {
        this.page=page;
        this.web = new WebCommons(page);
    }

    //Verify the cookies pop-up is displayed.
    async verifyCookiesPopupIsDisplayed() {
        await this.web.isDisplayed(cookiesPageElements.cookiesPageHeader);
    }

    //Verify cookies pop-up logos.
    async verifyCookiesPopupLogos(){
        await this.web.isDisplayed(cookiesPageElements.creatioLogo);
        await this.web.isDisplayed(cookiesPageElements.cookiebotLogo);
    }

    //Verify cookies pop-up content.
    async verifyCookiesPopupContent(expectedContent: string){
        const actualContent = await this.web.gettext(cookiesPageElements.cookiesPopupContent);
        await this.web.compareValues(actualContent, expectedContent);
    }

    //Verify cookies pop-up switch buttons.
    async verifyCookiesPopupSwitchButtons(){
        await this.web.isDisplayed(cookiesPageElements.necessarySwitchButton);
        await this.web.isDisplayed(cookiesPageElements.preferencesSwitchButton);
        await this.web.isDisplayed(cookiesPageElements.marketingSwitchButton);
        await this.web.isDisplayed(cookiesPageElements.statisticsSwitchButton);
    }
    async verifySwitchButtons(){
        await this.web.isDisplayed(cookiesPageElements.allowAllButton);
        await this.web.isDisplayed(cookiesPageElements.allowSelectionButton);
        await this.web.isDisplayed(cookiesPageElements.denyButton);
    }
    async verifyShowdetailsButton(){
        await this.web.isDisplayed(cookiesPageElements.showDetailsLink);
    }
    async clickShowDetailslink(){
        await this.web.click(cookiesPageElements.showDetailsLink);
    }
    async cookiespopupExpandView(){
await this.web.isDisplayed(cookiesPageElements.cookiesPopupExpandedContent);
    }
    async clickOnSelectionButton(cookiesbutton:string){
        switch(cookiesbutton.toLowerCase()){
            case "allow all":
              await this.web.click(cookiesPageElements.allowAllButton);
              break;
            case "allow selection":
                await this.web.click(cookiesPageElements.allowSelectionButton);
                break;  
            case "deny":
                await this.web.click(cookiesPageElements.denyButton);
                break;
        }
        
    }
    async verifyCookiesPopupClose(){
        await this.web.isDisappeared(cookiesPageElements.cookiesPageHeader);
    }
}