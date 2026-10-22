 let s1:string="slient";
 let s2:string="Listen";
 let s3:string="Hello";
 let s4:string="World";

class assignment{

add(a:string,b:string): void{
let ar:string[]=a.toLowerCase().split("").sort();
let ar2:string[]=b.toLowerCase().split("").sort();

let ss1:string=String(ar);
let ss2:string=String(ar2);


if(ss1==ss2){
    console.log("anograms");
}
else{
    console.log("not anograms");
}
}
}

let obj=new assignment();
obj.add(s1,s2);

obj.add(s3,s4);