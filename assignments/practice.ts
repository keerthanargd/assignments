let int: number = 5;

for (let i: number = 1; i <= int; i++) {
    let st: string = "";
    for (let k: number = int-1; k >= i; k--) {
        st = st + " ";
    }
    for (let j: number = 1; j <= i; j++) {
        st = st + "*"+" ";
    }
    console.log(st);
}
for (let i: number = 1; i <=int-1; i++) {
    let st: string = "";
    for (let k: number = 1; k <=i; k++) {
       
          st =st+" ";
    }

    for (let j: number = 1; j <=int-i; j++) {
        st =st+"*"+" ";
      
    }
    console.log(st);
}
