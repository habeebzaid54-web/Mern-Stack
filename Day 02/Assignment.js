/* Part A: 2 QUESTION : Fix the variable Names*/
 
let user_name = "Alice";
console.log(user_name);
let first_Price = 1000;
console.log(first_Price);
let total_cost = 250;
console.log(total_cost);
let user_Age = 25;
console.log(user_Age);

/* 3 QUESTION : Naming Coventions Practice */

/* store a person's email address */
let emailAddress = "john@example.com";
console.log(emailAddress);

// store whether a user is logged in (boolean)
let isUserloggedIn = true ;
console.log(isUserloggedIn);

// Store the maximum number of attempts
const maxAttempts = 3;
console.log(maxAttempts);

// Store a student's final grade
let finalGrade = 85;
console.log(finalGrade);

// Store a product's price in dollars
let productPrice = 99.99;
console.log(productPrice);


/* Part B : Booleans and Data Types
QUESTION 4 : Boolean practice */

// Create a variable for "is it raining?" - Set it to false
let isRaining = false;
console.log(isRaining);

// Create a variable for "is the user an adult?" (age >= 18) - Set it to true
let isUserAdult = true;
console.log(isUserAdult);

// Create a variable for "does the password match?" - Set it to false
let doesPasswordMatch = false;
console.log(doesPasswordMatch);

/* QUESTION 5 : Dynamic Typing */

let x = 10;
console.log(typeof(x));
let x2 = "Hello";
console.log(x2);
let x3 = true ;
console.log(x3);

/* Part C : Strings and Indexing 
 QUESTION 6 : Strings Indexing */

let language = "javascript"
console.log(language[0]);
console.log(language[4]);
console.log(language.length);

/* QUESTION 7 : String Creation */

// Create a string with double quotes
let message1 = "this is a string with double quotes";
console.log(message1);

// Create a string with single quotes that says: It's a sunny day
let message2 = " it's a sunny day";
console.log(message2);

// Create a string with double quotes that says: He said, "Hello!"
let message3 = "He said, 'Hello!'";
console.log(message3);

/* QUESTION 8 : String Concatenation */

let firstName = "john";
let lastName = "Doe";

// Concatenate to create "John Doe"
let fullName = firstName + " "+ lastName;
console.log(fullName);

// Create a message: "Hello, John Doe!"
let greeting = "Hello, " + fullName + "!";
console.log(greeting);

let age = 25

// Create: "John is 25 years old"
let info = firstName + " is " + age + " years old ";
console.log(info);


// Part D: Template Literals
// QUESTION 9: Convert to Template Literals

let name = "Alice";
let score = 95;
let message = `student ${name} scored ${score} points.`;
console.log(message);

let product = "Laptop";
let price = 999;
let quantity = 2;

let total = price * quantity;

// Template literal version
let receipt = `Item: ${product}, quantity: ${quantity}, Total: $${total}`;
console.log(receipt);


// QUESTION 10 :  Template Literal Practice

let cityName = "Paris";
let temperature = 25;

// Template literal
let weather = `the temperature in ${cityName} is ${temperature} degrees.`;
console.log(weather);

let hourOfDay = 14;
let userName = "Bob";

// Template literal
let greeting1 = `Good afternoon, ${userName}! it's ${hourOfDay}.`;
console.log(greeting1);

// QUESTION 11 : Null or undefined.

// A variable declared but not assigned

//let score1;
//console.log(score1);

// A variable intentionally set as empty console

//let winner =  _______;
//console.log(winner);

// Accessing a non-existing property

//let user = { name: "Alice"};
//console.log(user.age); 

//Part F : Comparision Operators
// QUESTION 12 : Predict the Output.

console.log(10 > 5); //true
console.log( 3 < 2); //false
console.log(5 >= 5); //true
console.log(8 <= 10); //true
console.log(7 != 7); //false
console.log(15 > 20); //false

// QUESTION 13 : Write Comparisions

let age1 = 18;
// age is greater than or equal to 18 true

let result = age1 >= 18; // true
console.log(result);

let  temperature1 = 30;
// Write a comparison that returns true (temperature is greater than 25)

let result1 = temperature1 > 25; //true
console.log(result1);

let score1 = 75;
// Write a comparison that returns false (score is less than 60) // Write a comparison that returns false (score is less than 60)

let result2 = score1 < 60; //false
console.log(result2);

//Part G : Loose vs Strict Equality 
//QUESTION 14: == VS ===
 
console.log(5 == 5); //true
 console.log(  5 === 5) ; //true
 console.log(5 == "5" ); //true
 console.log(5 === "5"); //false
 console.log(true == 1); //true
 console.log(true === 1); //false
 console.log(0 == false); //true 
 console.log(0 === false); //false

 //QUESTION 15 : Fix the Code

 // Current code with loose equality
// Current code with loose equality
let userInput = "10" ;
if  (userInput == 10) { 
console.log ("Input is 10") ;
}

// Your corrected version with strict equality:
let userInput1 = "10";

if (userInput1 === "10") {
    console.log("input is 10");
}


// QUESTION 16 : String Comparision Prediction 

console.log('a' > 'A'); //true
console.log('b' < 'c'); //true
console.log('apple' < 'banana'); //true
console.log('Z' < 'a'); //true
console.log("10" < "2"); //true

//Explain why "10" < "2" gives that result:

//1 comes before 2 that is why 10 is considered.

// QUESTION 17: Case-Insenitive 

let str1 = "Hello";
let str2 = "HELLO";

// Comparison that returns true (comparing in lowercase)
str1.toLowerCase() === str2.toLowerCase() ;
console.log(str1.toLowerCase);

// Another comparison that returns true (also comparing in lowercase)
str1.toLowerCase() === str2.toLowerCase();


// QUESTION 18: User Greeting 

let userName1 = "Sarah";
let hour = 9; // 9AM
 
// Create a greeting: "Good morning, Sarah!"
// Hint: Use template literals

let greeting2 = `Good morning, ${userName}!"`;
console.log(greeting2);

// QUESTION 19 : Age Checker

let userAge = 16;
let minimumAge = 18;

// Write a comparison to check if user is old enough

let isOldEnough = userAge > minimumAge;
console.log(isOldEnough); //false

//QUESTION 20 : Email Validator

// Get the first character
let email = "alice @example.com";
let firstChar = email[0];

// Check if it's a lowercase letter (between 'a' and 'z')
let isValid = firstChar >= 'a' && firstChar <= 'z';
console.log(isValid); //true

// QUESTION 21 : String Builder
 let productName = "Wireless Mouse";
let productPrice1 = 29.99;
let inStock = true;

//Create: "Product: Wireless Mouse | Price: $29.99 | In Stock: true"

let description = `productName: ${productName} price: ${price} inStock: ${inStock}`;
console.log(description);

// QUESTION 22 : Initial Generator

let firstName1 = "John";
let  middleName =  "Robert";
let lastName1 = "Smith" ;

// Create initials : "J.R.S."
let initials = firstName1[0] + "." + middleName[0] + "." + lastName1[0] + ".";
console.log(initials);

// Part J : Debugging Practice
// QUESTION 23 : Find and Fix Errors

// Code with errors:
// Code with errors:
/*let 1stPlace  = "Gold" ;
let user name  = "Alice" ;
let total-cost = 100;

if  (age = 18 )  {
console .log ("You can vote") ;
}
let message =  'It's a beautiful day';*/

//Corrected code
let firstplace = "Gold";
let userName2 = "Alice";

let totalCost = 100;
let age2 = 18;

if (age===18) {
    console.log("you can vote");
}

let message4 = "It's a beautiful day";
console.log(message4);

//QUESTION 24: Logic Error

/* let userInput = "25";

if (userInput === 25) {
    console.log("Input is correct");
} else {
     console.log("Input is incorrect")
    } */

     let userInput2 = "25"; 

     if ( Number(userInput) === 25) {
         console.log("Input is correct");
     } else {
        console.log("Input is incorrect");
     }

     // QUESTION 25 : Password Validator

     let password = "Pass123";

     // 1. Password length is at least 6 characters
let isLongEnough = password.length >=6;

//2. First character is uppercase (between 'A' and 'Z')
let startsWithUppercase = password[0] >='A' && password[0] <= 'Z';

// 3. Last character is a digit (between '0' and '9')
let endsWithNumber = 
    password[password.lenth-1] >= '0' &&
    password[password.length-1] <= '9';

console.log("password is long enough:", isLongEnough); //true
console.log("starts with uppercase:", startsWithUppercase); //true
console.log("Ends with number:", endsWithNumber); //false






 








