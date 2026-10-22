.let transaction : number[]= [
    50000,
    -2000,
    3000,
    -15000,
    -200,
    -300,
    4000,
    -3000
];

let creditCount: number = 0;
let debitCount: number = 0;
let totalCredit: number = 0;
let totalDebit: number = 0;
let balance: number = 0;
let suspiciousCount: number = 0;

for(let i=0;i<=transaction.length;i++){
    let amt:number=transaction[i];
    //credit amount
    if(amt>0){
        creditCount++;
        totalCredit = totalCredit + amt;
        balance = balance + amt;
    }
     // Suspicious Credit
        if (amt > 10000) {
           suspiciousCount++;
        }

 // Debit Transaction
    else if (amt < 0) {
        debitCount++;
        totalDebit = totalDebit + Math.abs(amt);
        balance = balance + amt;

        // Suspicious Debit
        if (amt < -10000) {
            suspiciousCount++;
        }
    }
}

console.log("Total Credit Transactions: " + creditCount);
console.log("Total Debit Transactions: " + debitCount);

console.log("Total Amount Credited: " + totalCredit);
console.log("Total Amount Debited: " + totalDebit);

console.log("Total Amount Remaining: " + balance);

console.log("Total Suspicious Transactions: " + suspiciousCount);