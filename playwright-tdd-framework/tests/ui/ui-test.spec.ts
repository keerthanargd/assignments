import { test } from '@playwright/test'
import { CookiesPageSteps } from '../../page-objects/page-steps/cookies-page-steps.ts'
import { HomePageSteps } from '../../page-objects/page-steps/home-page-steps.ts'
import { LoginPageSteps } from '../../page-objects/page-steps/login-page-steps.ts'
import data from '../../testdata/ui/data.json' with {type:"json"}

let cookiesPage: CookiesPageSteps;
let loginPage: LoginPageSteps;
let homePage: HomePageSteps;

test.describe('UI Tests', () => {

    test.beforeEach(async ({ page }) => {
        cookiesPage = new CookiesPageSteps(page);
        loginPage = new LoginPageSteps(page);
        homePage = new HomePageSteps(page);
    });
    //Test Case 1: Verify the cookies pop-up is launched successfully.
    test('Verify the cookies pop-up is launched successfully.', async () => {
        await loginPage.launchApplication();
        await cookiesPage.verifyCookiesPopupIsDisplayed();
        await cookiesPage.cookiespopupExpandView();
    });
    //Test Case 2: Verify cookies pop-up content. 
    test('Verify the cookies popup content', async()=>{
        await loginPage.launchApplication();
        await cookiesPage.verifyCookiesPopupIsDisplayed();
       const testdata=data['Verify cookies pop-up content'];
        await cookiesPage.verifyCookiesPopupContent(testdata.content);

    });
    //Test Case 3: Verify cookies pop-up logos. 
    test('Verify the cookies popup logo' ,async()=>{
        await loginPage.launchApplication();
        await cookiesPage.verifyCookiesPopupIsDisplayed();
 await cookiesPage.verifyCookiesPopupLogos();

    });
    
   //Test Case 4: Verify cookies pop-up switch buttons.
   test('verify cookies popup switch buttons displayed' ,async()=>{
    await loginPage.launchApplication();
        await cookiesPage.verifyCookiesPopupIsDisplayed();
        await cookiesPage.verifyCookiesPopupSwitchButtons();
   })

    //Test Case 5: Verify cookies pop-up selection buttons. 
 test('verify cookies popup  buttons displayed' ,async()=>{
    await loginPage.launchApplication();
        await cookiesPage.verifyCookiesPopupIsDisplayed();
        await cookiesPage.verifySwitchButtons();
   })
    //Test Case 6: Verify the Cookies pop-up shows the Details link. 
    test('verify cookies popup  show the details link displayed' ,async()=>{
    await loginPage.launchApplication();
        await cookiesPage.verifyCookiesPopupIsDisplayed();
        await cookiesPage.verifyShowdetailsButton();
        await cookiesPage.clickShowDetailslink();
        await cookiesPage.cookiespopupExpandView();
})
//Test Case 7: Verify the cookies pop-up is closed successfully after clicking on the selection button.

test('verify cookies popup closed sucessfully after clicking on selection button' ,async()=>{
        await loginPage.launchApplication();
        await cookiesPage.verifyCookiesPopupIsDisplayed();
        const testdata=data['verify cookies popup closed'];
        await cookiesPage.clickOnSelectionButton(testdata.button);
        await cookiesPage.verifyCookiesPopupClose();

})
//Test Case 8: Verify login page is displayed. 
    test('Verify login page is displayed', async () => {
        await loginPage.launchApplication();
        await cookiesPage.verifyCookiesPopupIsDisplayed();
        await cookiesPage.verifyCookiesPopupSwitchButtons()
        const testdata=data['verify cookies popup closed'];
        await cookiesPage.clickOnSelectionButton(testdata.button);
        await cookiesPage.verifyCookiesPopupClose();
        await loginPage.loginPageDisplayed();
    })
    
    //Test Case 9: Verify the login feature with invalid credentials. 
    test('Verify Invalid Login', async () => {
        const testdata = data["Verify Invalid Login"];
        await loginPage.launchApplication();
        await cookiesPage.verifyCookiesPopupIsDisplayed();
        await cookiesPage.verifyCookiesPopupSwitchButtons();
        await cookiesPage.clickOnSelectionButton(testdata.button);
        await cookiesPage.verifyCookiesPopupClose();
        await loginPage.loginPageDisplayed();
        await loginPage.EnterloginCredentials(testdata.username, testdata.password);
        await loginPage.clickOnLoginButton();
        await loginPage.verifyLoginErrorMessageIsDisplayed();
    });

    //Test Case 10: Verify the login feature with valid credentials. 
    test('Verify Valid Login', async () => {
        const testdata = data["Verify Valid Login"];
        await loginPage.launchApplication();
        await cookiesPage.verifyCookiesPopupIsDisplayed();
        await cookiesPage.verifyCookiesPopupSwitchButtons();
        await cookiesPage.clickOnSelectionButton(testdata.button);
        await cookiesPage.verifyCookiesPopupClose();
        await loginPage.loginPageDisplayed();
        await loginPage.EnterloginCredentials(testdata.username, testdata.password);
        await loginPage.clickOnLoginButton();
        await loginPage.verifyLoginSuccessMessageIsDisplayed();
    });

    //Test Case 11: Verify the forgot password feature. 
    test('Verify Forgot Password', async () => {
        const testdata = data["Verify Forgot Password"];
        await loginPage.launchApplication();
        await cookiesPage.verifyCookiesPopupIsDisplayed();
        await cookiesPage.verifyCookiesPopupSwitchButtons();
        await cookiesPage.clickOnSelectionButton(testdata.button);
        await cookiesPage.verifyCookiesPopupClose();
        await loginPage.loginPageDisplayed();
        await loginPage.EnterloginCredentials(testdata.username);
        await loginPage.verifyForgotPasswordLinkAvailable();
        await loginPage.verifyForgotPasswordConfirmationMessageIsDisplayed();        
    });

    //Test Case 12: Verify social media login options. 
    test('Verify Social Media Login Options', async () => {
        const testdata = data["Verify Social Media Login Options"];
        await loginPage.launchApplication();
        await cookiesPage.verifyCookiesPopupIsDisplayed();
        await cookiesPage.verifyCookiesPopupSwitchButtons();
        await cookiesPage.clickOnSelectionButton(testdata.button);
        await cookiesPage.verifyCookiesPopupClose();
        await loginPage.loginPageDisplayed();
        await loginPage.verifysocialMedialogo();
    });


})