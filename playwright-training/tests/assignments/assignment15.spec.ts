import { test, expect, firefox } from '@playwright/test';

test('assignment15 DEMOQA websote validation', async ({ page }) => {

    // 1. Enter URL and Launch the application (https://demoqa.com/automation-practice-form)
    await page.goto('https://demoqa.com/automation-practice-form');
    const Actualtitle = await page.title();
    const Expectedtitle = "demosite";
    await expect(Actualtitle).toBe(Expectedtitle);

    // 2. Wait for Page-load
    const header = await page.locator('//h1[text()="Practice Form"]');
    await expect(header).toBeVisible();

   /* // 3. Enter First name and Last name
    const Firstname = await page.locator('input#firstName');
    const placeholderText = await Firstname.getAttribute("placeholder");
    await Firstname.clear();
    await Firstname.fill('Ravichandran');
    const textEntered = await Firstname.getAttribute('value');
    await Firstname.press('Enter');

    const Lastname = await page.locator('input#lastName');
    const placeholderText1 = await Lastname.getAttribute("placeholder");
    await Lastname.clear();
    await Lastname.fill('Keerthana');
    const textEntered1 = await Lastname.getAttribute('value');

    await Lastname.press('Enter');

    // 4. Enter Email
    const useremail = await page.locator('input#userEmail');
    const placeholderText2 = await useremail.getAttribute("placeholder");
    await useremail.clear();
    await useremail.fill('Keerthanaravichandra@gmail.com');
    const textEntered2 = await useremail.getAttribute('value');

    await useremail.press('Enter');

    // 5. Select Gender (Male)
   await radiovalue(page,"Male");

    // 6. Enter mobile number
    const mobilenumber = await page.locator('input#userNumber');
    const placeholderText3 = await useremail.getAttribute("placeholder");
    await mobilenumber.clear();
    await mobilenumber.fill('8754997947');
    const textEntered3 = await mobilenumber.getAttribute('value');
    await mobilenumber.press('Enter');


    // 7.Select DOB (1-Feb-1991)
    await dataofbirth(page,"1","April","1991");*/


    // 8.Search and Select Computer Science and English
    await SelectSubjects(page,['computer science','english']);

    // 9.Select Hobbies as Sports and Reading
    await hobbiesfunc(page, ['Sports','Reading']);
    // 10.Upload photo

   // const fileUpload = await page.locator('input#uploadPicture');
    //await fileUpload.setInputFiles('.files/keerthan_photo_enhanced.jpg');

    // 11.Submit Details
    //const submit = await page.locator('button#submit');
    //await submit.click();*/
})
async function dataofbirth(page:any,day:string,month:string,year:string){
   const dob = await page.locator('input#dateOfBirthInput');
    await dob.click();
    const monthdropdown=await page.locator('//select[@class="react-datepicker__month-select"]');
    await monthdropdown.selectOption(`${month}`);
   const yeardropdown= await page.locator('//select[@class="react-datepicker__year-select"]');
    await yeardropdown.selectOption(`${year}`);
    const dateselection=await page.locator(`//div[text()="${day}" and contains(@aria-label ,"${month}")]`);
    await dateselection.click(); 
}

async function radiovalue(page:any, radio:string) {
    const radiobutton = await page.getByLabel(`${radio}`, { exact: true });
    await radiobutton.click();
    
}


async function SelectSubjects(page: any , subjects:string[]){
const search = await page.locator('input#su0bjectsInput');
    for(const opt of subjects){
    await search.fill(opt);
    await search.press('Enter');

    }
}

async function hobbiesfunc(page:any , hobbies:string[]){
for(const hob of hobbies){
    const check1 = await page.locator('//label[text()=  `${hobbies}`]');
    const isCheckboxSelected = await check1.isChecked();
    if (!isCheckboxSelected) {
       await check1.check();
    }
}
    
}