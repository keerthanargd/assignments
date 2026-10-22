let n:String  = "Hello Java 123 World!";
let alphaCount:number = 0;
let digitCount:number = 0;
let spaceCount:number = 0;
let specialCount:number=0;
//let tri:string=n.replaceAll(" ","");

for(let num of n){
    if(/[a-zA-Z]/.test(num)){
        alphaCount++;
    }
    else if(/[0-9]/.test(num)){
        digitCount++;
    }
    else if(/["\s]/.test(num)){
        spaceCount++;
    }
       else {
        specialCount++;
    }
}
console.log("--- Character Counts ---"); 
console.log("Alphabets: " + alphaCount); 
console.log("Digits: " + digitCount); 
console.log("Spaces: " + spaceCount);
console.log("special characters: " + specialCount);













