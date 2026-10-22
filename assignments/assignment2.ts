// A bank evaluates loan applicants based on the following criteria: 
function loanAllocation() {
    //Input data format
    interface customerdetails {
        "customerName": string,
        "creditScore": number,
        "income": number,
        "isEmployed": boolean,
        "debtToIncomeRatio": number
    }
    //Loan applicants details
    let customerinfo: customerdetails = {
        "customerName": "John Doe",
        "creditScore": 720,
        "income": 55000.0,
        "isEmployed": true,
        "debtToIncomeRatio": 35.0
    }
    //check wheather the credit score is above 750, the loan is automatically approved. 
    if (customerinfo.creditScore > 750) {
        console.log(`the customer credit score is  ${customerinfo.creditScore} hence Loan approved`);
    }
    //check wheather the credit score is between 650 and 750, additional checks are performed. 
    else if (customerinfo.creditScore <= 750 && customerinfo.creditScore >= 650) {
        console.log(`the customer credit score appeared between 750 to 650 which is ${customerinfo.creditScore} Hence Additional checks performed`);

        //For credit scores between 650 and 750, the customer’s income must be at least $50,000 for the loan to be considered. 
        if (customerinfo.income >= 50000) {
            console.log(`Employee getting salary atleast 50000 which is ${customerinfo.income} hence checking the customer is employed or not`);
            //the customer’s income is at least  50,000, so the system checks whether the customer is employed or not. 
            if (customerinfo.isEmployed == true) {
                console.log(`the customer employment status is ${customerinfo.isEmployed} so checking on DTI ratio`)
                //the DTI ratio is less than 40%, so the loan is approved.
                if (customerinfo.debtToIncomeRatio < 40) {
                    console.log(`the DTI ratio is less than 40% which is ${customerinfo.debtToIncomeRatio}, so the loan is approved`);
                }
                //the DTI ratio is 40% or greater, so the loan is denied. 
                else {
                    console.log("the DTI ratio is 40% or greater, so the loan is denied.");
                }
            }
            //The customer is unemployed, so the loan is denied. 
            else {
                console.log("The customer is unemployed, so the loan is denied. ");
            }
        }
        //The customer is getting less than 50000 salary, so the loan is denied. 
        else {
            console.log("The customer is getting less than 50000 salary, so the loan is denied.");
        }
    }
    //The credit score is not matched hence loan denied
    else {
        console.log("The credit score is below 650, the loan is denied");
    }

}
loanAllocation();