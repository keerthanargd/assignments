let input:string="programming";
let output:string="";

for(let i:number=0;i<input.length;i++){
    let b:boolean=false;
    for(let j:number=0;j<output.length;j++){
    if(input.charAt(i)==output.charAt(j)){
        b=true;
    break;
    }
}
if(b==false){
output=output+input.charAt(i);
}
}

console.log(output);