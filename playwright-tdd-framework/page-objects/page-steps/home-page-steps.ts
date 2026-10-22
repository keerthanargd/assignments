import {Page} from '@playwright/test'
import { WebCommons } from '../../commons/ui/web-commons.ts'
import homePageElements from '../page-elements/home-page-elements.json' with {type: "json"};

export class HomePageSteps {
    page:Page;
    web:WebCommons;
    constructor(page: Page) {
        this.page=page;
        this.web = new WebCommons(page);
    }
     async verifyHomePageIsDisplayed(){
        await this.web.isDisplayed(homePageElements.homePageHeader);
    }
}