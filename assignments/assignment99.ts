let transactions: Map<number, number> = new Map();
transactions.set(1, 50000);
transactions.set(2, -2000);
transactions.set(3, 3000);
transactions.set(4, -15000); //Duplicate key will not be added to the map. It will update the value of the existing key.
transactions.set(5, -200);
transactions.set(6, -300);
transactions.set(7, 4000);
transactions.set(8, -3000); //Duplicate key will not be added to the map. It will update the value of the existing key.
console.log(transactions);


let creditValue: number = 0
let debitValue: number = 0
let totalC: number = 0
let totalD: number = 0
let bal: number = 0
let susp: number = 0

for (let [transactionId, val] of transactions) {
    if (val > 0) {
        creditValue++;
        totalC += val;
    }
    else if (val < 0) {
        debitValue++;
        totalD += Math.abs(val);
    }
    bal += val;
    if (val > 10000){
        susp++;
        console.log("Suspicious amount credited in account:"+ transactionId, val);
    }
else if (val < -10000) {
    susp++;
    console.log("Suspicious amount debited in account:"+ transactionId, val);
}
}

console.log("Total Credit Transactions: " + creditValue);
console.log("Total Debit Transactions: " + debitValue);

console.log("Total Amount Credited: " + totalC);
console.log("Total Amount Debited: " + totalD);

console.log("Total Amount Remaining: " + bal);

console.log("Total Suspicious Transactions: " + susp);