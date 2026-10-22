// Store the stock prices for each day
let prices: number[] = [7, 1, 5, 3, 6, 4];

// Initially, consider the first day's price as the minimum price
let minimumPrice: number = prices[0];

// This variable stores the maximum profit found so far
let finalPrice: number = 0;

// Loop through each day of the prices array
for (let i: number = 0; i < prices.length; i++) {

    // Check whether the current day's price is lower
    // than the minimum price we have found so far
    if (prices[i] < minimumPrice) {

        // If current price is lower, update minimumPrice
        minimumPrice = prices[i];
    }

    // Create a variable to store the profit for the current day
    let profit: number = 0;

    // Check whether we can make a profit by selling today
    // using the minimum price found so far as the buying price
    if (minimumPrice < prices[i]) {

        // Calculate profit:
        // Current day's selling price - Minimum buying price
        profit = prices[i] - minimumPrice;
    }

    // Check whether the current profit is greater
    // than the maximum profit found so far
    if (profit > finalPrice) {

        // If current profit is greater,
        // update finalPrice with the current profit
        finalPrice = profit;
    }
}

// Print the maximum profit
console.log(finalPrice);