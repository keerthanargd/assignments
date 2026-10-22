let sentence: string = "Java programming is fun and challenging";

// Split the sentence into individual words
let words: string[] = sentence.split(" ");

let reverseWords: string = "";

let count: number = 0;
// 1. Count the total number of words
console.log("Total number of words: " + words.length);

let finalstring: string = "";

// 2. Print the sentence words in reverse order
for (let j: number = count - 1; j >= 0; j--) {
    reverseWords += words[j] + " ";
}

console.log("Words in reverse order: " + reverseWords);


// 3. Convert the first character of each word to uppercase
for (let chars of words) {

    finalstring = finalstring +
        chars.charAt(0).toUpperCase() +
        chars.slice(1) +
        " ";
}

console.log("Sentence with first character uppercase: " + finalstring);

let eachnumber: Map<string, number> = new Map();

let count1: number = 0;

for (let num of words) {
    count1 = num.length;
    eachnumber.set(num, count1);
}
console.log(`count for each words:`, eachnumber);