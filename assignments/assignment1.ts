// 1. Temperature of a city in degrees Celsius
let temperature: number = 25.5;
console.log(`The temperature of the city is ${temperature} degrees Celsius.`);

// 2. Whether a customer has placed an order
let hasPlacedOrder: boolean = true;
console.log(`The customer has placed an order: ${hasPlacedOrder}.`);

// 3. Person's phone number
let phoneNumber: string = "123-456-7890";
console.log(`The person's phone number is ${phoneNumber}.`);

// 4. Amount of money in a customer's bank account
let bankAmount: number = 1000.50;
console.log(`The amount of money in the customer's bank account is ${bankAmount}.`);

// 5. Person's email address
let email: string = "john.doe@example.com";
console.log(`The person's email address is ${email}.`);

// 6. Coordinates of a location
let latitude: number = 37.7749;
let longitude: number = -122.4194;
console.log(`The coordinates of the location are latitude ${latitude} and longitude ${longitude}.`);

// 7. Person's marital status
let maritalStatus: boolean = true;
console.log(`The person's marital status is ${maritalStatus}.`);

// 8. Person's occupation
let occupation: string = "Software Engineer";
console.log(`The person's occupation is ${occupation}.`);

// 9. Person's favourite colour
let favouriteColour: string = "Blue";
console.log(`The person's favourite colour is ${favouriteColour}.`);

// 10. Current year
let currentYear: number = 2023;
console.log(`The current year is ${currentYear}.`);

// 11. Number of followers on a social media platform
let followers: number = 1000000;
console.log(`The number of followers on the social media platform is ${followers}.`);

// 12. Rating of a movie
let movieRating: number = 7.5;
console.log(`The rating of the movie is ${movieRating}.`);

// 13. Person's blood type
let bloodType: string = "A";
console.log(`The person's blood type is ${bloodType}.`);

// 14. Title of a book
let bookTitle: string = "To Kill a Mockingbird";
console.log(`The title of the book is "${bookTitle}".`);

// 15. Number of employees in a company
let numberOfEmployees: number = 500;
console.log(`The number of employees in the company is ${numberOfEmployees}.`);

// 16. Time of an event
let eventTime: string = "2:30 PM";
console.log(`The time of the event is ${eventTime}.`);

// 17. Name of a country
let countryName: string = "United States";
console.log(`The name of the country is ${countryName}.`);

// 18. Person's eye colour
let eyeColour: string = "Brown";
console.log(`The person's eye colour is ${eyeColour}.`);

// 19. Person's birthplace
let birthplace: string = "New York City";
console.log(`The person's birthplace is ${birthplace}.`);

// 20. Distance between two cities
let distance: number = 200.5;
console.log(`The distance between the two cities is ${distance}.`);

let details: number[]=[25.5,100.5,37.7749,-122.4194,2023,1000000,7.5,500];
let text: string[]=["123-456-7890","john.doe@example.com","Software Engineer","Blue.",'A.',"To Kill a Mockingbird","2:30 PM","United States","Brown.","New York City"]
let info: (string | number |boolean)[]=[25.5,100.5,37.7749,-122.4194,2023,1000000,7.5,500,"123-456-7890","john.doe@example.com","Software Engineer","Blue.",'A.',"To Kill a Mockingbird","2:30 PM","United States","Brown.","New York City",true,false];
 console.log(details.length);
 console.log(text.length);
 console.log(info.length);
 console.log(details[0],details[(details.length)-1]);