let input: number[] = [7, 25, 1];

// Assume the current number is prime
let condition: boolean = true;

// Loop through each number in the array
for (let i of input) {

    // Numbers less than or equal to 1 are not prime
    if (i <= 1) {
        condition = false;
    }

    else {

        // Start checking divisibility from 2
        for (let j: number = 2; j < i; j++) {

            // If i is exactly divisible by j,
            // then i is not a prime number
            if (i % j == 0) {

                // Mark the number as not prime
                condition = false;

                // No need to check further
                break;
            }
        }
    }

    // If condition is still true,
    // the number is prime
    if (condition) {
        console.log("prime number is : " + i);
    }
}