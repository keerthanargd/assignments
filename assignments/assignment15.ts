let sentence:string = "Java programming is fun";
let words:string[]=sentence.split(" ");
let reversewords:string="";
let reversechar:string="";

for(let i:number=words.length-1;i>=0;i--){
    reversewords= reversewords+ " " + words[i];
}
console.log(reversewords);

// reverse the string
let reverseString: string = "";
for (let i: number = sentence.length - 1; i >= 0; i--) {
    reverseString = reverseString + sentence.charAt(i);
}
console.log(`Reverse of string is : ${reverseString}`);