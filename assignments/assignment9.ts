let paragraph: string = "Java is a popular programming language. Java is used for web development, mobile applications, and more.";
let words1: string[] = paragraph.split(" ");
let count2: number = 0;
console.log('Total number of occurrences of the word "Java" with indexes=')
for (let i: number = 0; i <= words1.length - 1; i++) {
    if (words1[i] == "Java") {
        console.log(words1[i] + "-" + i);
        count2++
    }

}
console.log("Total count of the word Java = " +count2);
