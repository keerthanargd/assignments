let n: number = 5;

for (let i: number = 1; i <= n; i++) {

      let stg: string = "";
    for (let j: number = n; j >= i; j--) {
  
        stg = stg+" ";
     
    }
    for (let m: number = 1; m <= i; m++) {
       
        stg = stg+"*";
    }

    console.log(stg);
}
     