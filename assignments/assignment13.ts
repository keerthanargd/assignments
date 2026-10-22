
let Input: string = "Java is fun. Java is powerful. Java is everywhere!";
let word: string[] = Input.split(" ");

let final: Map<string, number> = new Map();

for (let i: number = 0; i <word.length; i++) {
    let count:number=0;
    for (let j: number = 0; j < word.length; j++) {
        if (word[i] == word[j]) {
count++;
        }
    }
final.set(word[i],count);
//console.log(final);
}
//final.set(word[i],count);
console.log(final);