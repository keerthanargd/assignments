let n2: number = 10;
let factorial: number = 1;

if(n2<0){
console.log("negative number");
}
else if(n2==0){
    console.log("n2=0");
}
else{
for (let i: number = 1; i <= n2; i++) {
    factorial = factorial * i;
}

console.log(factorial);
}
