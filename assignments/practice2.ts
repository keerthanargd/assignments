let nu:number=5;

for(let i:number=1;i<=nu;i++){

let s1:string="";
for(let j:number=nu;j>=i;j--){
    s1=s1+"*";
}
for(let k:number=1;k<=i;k++){
    s1=s1+" ";
}
console.log(s1);

}