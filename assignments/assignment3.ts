let studentName : string[]=["Suresh","Mahesh","Naresh"];
let studentMarks : number[]=[75, 80, 82];
let finalMarks :number[]=[];
let total :number=0;

console.log("update marks:")
for(let i:number =0;i<studentMarks.length;i++){
finalMarks[i]=studentMarks[i]+10;
console.log(studentName[i] + ": " + finalMarks[i]);
total=total+finalMarks[i];

}

let avgMarks=total/studentMarks.length;
console.log("Average Marks:"+ avgMarks.toFixed(1));
