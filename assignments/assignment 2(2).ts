function loanAllocation(
    //Input data format
      
        customerName: string,
        creditScore: number,
        income: number,
        isEmployed: boolean,
        debtToIncomeRatio: number):void{


        if (creditScore > 750) {
        console.log(`the customer credit score is  ${creditScore} hence Loan approved`);
    }
    //check wheather the credit score is between 650 and 750, additional checks are performed. 
    else if (creditScore <= 750 && creditScore >= 650) {
        console.log(`the customer credit score appeared between 750 to 650 which is ${creditScore} Hence Additional checks performed`);

        //For credit scores between 650 and 750, the customer’s income must be at least $50,000 for the loan to be considered. 
        if (income >= 50000) {
            console.log(`Employee getting salary atleast 50000 which is ${income} hence checking the customer is employed or not`);
            //the customer’s income is at least  50,000, so the system checks whether the customer is employed or not. 
            if (isEmployed == true) {
                console.log(`the customer employment status is ${isEmployed} so checking on DTI ratio`)
                //the DTI ratio is less than 40%, so the loan is approved.
                if (debtToIncomeRatio < 40) {
                    console.log(`the DTI ratio is less than 40% which is ${debtToIncomeRatio}, so the loan is approved`);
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


loanAllocation(
     "John Doe",   // customerName
    720,          // creditScore
    55000.0,      // income
    true,         // isEmployed
    35.0          // debtToIncomeRatio
)

