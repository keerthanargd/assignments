let nu:number=10;

for(let i:number=1;i<=nu;i++){
    let s:string="";
    for(let j:number=nu;j>=i;j--){
s=s+" ";
    }
    for(let n:number=1;n<=i;n++){
        s=s+n+" ";
    }

console.log(s);
}
for (let h:number=1;h<=nu-1;h++){
    let p:string="";
    
    for(let k:number=1;k<=h;k++){
p=p+" ";
    }
    for(let g:number=1;g<=nu-h;g++){
p=p+" "+g;
    }
console.log(p);
}
