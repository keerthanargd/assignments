let numb: number = 5;

for (let i: number = 1; i <= numb; i++) {
    let diamond: string = "";
    for (let m: number = numb - 1; m >= i; m--) {
        diamond = diamond + " ";
    }
    for (let j: number = 1; j <= i; j++) {
        diamond = diamond + j + " ";

    }
    console.log(diamond);
}
for (let k: number = 1; k <= numb - 1; k++) {
    let st: string ="";

    for (let d: number = 1; d<= k; d++) {
        st = st + " ";
    }
    for (let l: number = 1; l <=numb-k; l++) {
        st = st + l + " ";
    }
    console.log(st);

}
