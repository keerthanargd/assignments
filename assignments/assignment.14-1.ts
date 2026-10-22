let st:string= "Hello Java 123 World!";
let trimst:string=st.replaceAll(" ","");
let l=trimst.length;
let fn: Map<string ,number>=new Map();
console.log(l);
let cou:number=1;
for (let i: number = 0; i < l; i++) {

    let ch: string = trimst[i];

    if (fn.has(ch)) {
        let cou: number = fn.get(ch)!;
        fn.set(ch, cou + 1);
    }
    else {
        fn.set(ch, 1);
    }
}
     

    //fn.set(trimst[i],cou);
    

console.log(fn);