import {Page} from '@playwright/test'
import { WebCommons } from '../../commons/ui/web-commons.ts'
import loginPageElements from '../page-elements/login-page-elements.json' with {type:"json"};
import data from '../../testdata/ui/data.json' with {type:"json"};

export class LoginPageSteps {
    page:Page;
    web:WebCommons;
    constructor(page: Page) {
        this.page=page;
        this.web = new WebCommons(page);
    }
    //Method to launch the application 
    async launchApplication(){
        await this.web.launchapplication();
    }

    async loginPageDisplayed(){
        await this.web.isDisplayed(loginPageElements.loginPageHeader);
    }
    async EnterloginCredentials(username:string ,password?:string){
        await this.web.type(loginPageElements.businessEmailTextBox, username);
        if(password!==undefined){
            await this.web.type(loginPageElements.passwordTextBox,password);
        }
    }
    async clickOnLoginButton(){
        await this.web.click(loginPageElements.loginButton);
    }
    async verifyForgotPasswordLinkAvailable(){
        await this.web.isDisplayed(loginPageElements.forgotPasswordLink);
    }
    async verifysocialMedialogo(){
        await this.web.isDisplayed(loginPageElements.linkedInIcon);
        await this.web.isDisplayed(loginPageElements.googleIcon);
    }
    async verifySignupLink(){
        await this.web.isDisplayed(loginPageElements.signUpLink);
    }
    async clickOnforgetPassword(){
        await this.web.click(loginPageElements.forgotPasswordLink);
    }
    //Method to verify forgot password confirmation message 
    async verifyForgotPasswordConfirmationMessageIsDisplayed(){
        await this.web.isDisplayed(loginPageElements.forgotPasswordConfirmationMsg);
    }

    //Method to verify login error message 
    async verifyLoginErrorMessageIsDisplayed(){
        await this.web.isDisplayed(loginPageElements.loginErrorMessage);
    }

    //Method to verify login success message 
    async verifyLoginSuccessMessageIsDisplayed(){
        await this.web.isDisplayed(loginPageElements.loginSuccessMessage);
    }

}