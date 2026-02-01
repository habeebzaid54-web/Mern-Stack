// Day 03 Notes 
//Control floe
//The if statement
//Syntax
if (condition) {
 // code executes if condition is true
}
//Example 1: Driver's License Check
let driverAge = 20;
if (driverAge >= 18) {
 console.log("Eligible for a license.");
}
// Output: Eligible for a license

//Example 2: Temperature Check
let temperature1 = 35;
if (temperature1 > 30) {
 console.log("It's hot outside!");
}
// Output: It's hot outside!

//Example 3: Password Validation
let password1 = "secure123";
if (password1.length >= 8) {
 console.log("Strong password");
}
// Output: Strong password

//The else if Statement
//Syntax
if (condition1) {
 // code if condition1 is true
} else if (condition2) {
 // code if condition2 is true
} else if (condition3) {
 // code if condition3 is true
}

//Example 1: Grading System
let score1 = 75;
if (score1 >= 90) {
 console.log("Grade: A+");
} else if (score1 >= 75) {
 console.log("Grade: A");
} else if (score1 >= 60) {
 console.log("Grade: B");
} else if (score1 >= 33) {
 console.log("Grade: C");
}
// Output: Grade: A

//Example 2: Traffic Speed Check
let speed = 85;
if (speed > 100) {
 console.log("Severe speeding - Heavy fine");
} else if (speed > 80) {
 console.log("Speeding - Warning");
} else if (speed > 60) {
 console.log("Normal speed");
}
// Output: Speeding - Warning

//Example 3: Age Category
let age1 = 35;
if (age1 >= 60) {
 console.log("Senior citizen");
} else if (age1 >= 18) {
 console.log("Adult");
} else if (age1 >= 13) {
 console.log("Teenager");
}
// Output: Adult

//Important Note
//Once one condition is true, the rest are skipped:
let num1 = 50;
if (num1 > 10) {
 console.log("Greater than 10"); // This executes
} else if (num1 > 30) {
 console.log("Greater than 30"); // This is skipped (even though true)
} else if (num1 > 40) {
 console.log("Greater than 40"); // This is also skipped
}
// Output: Greater than 10

//The else Statement
//Syntax
if (condition) {
 // code if true
} else {
 // code if false
}

//Example 1: Voting Eligibility
let age2 = 16;
if (age2 >= 18) {
 console.log("You can vote");
} else {
 console.log("You cannot vote yet");
}
// Output: You cannot vote yet

//Example 2: Even or Odd
let number = 7;
if (number % 2 === 0) {
 console.log("Even number");
} else {
 console.log("Odd number");
}
// Output: Odd number

//Example 3: Complete Chain
let temperature2 = 15;
if (temperature2 > 30) {
 console.log("Hot");
} else if (temperature2 > 20) {
 console.log("Warm");
} else if (temperature2 > 10) {
 console.log("Cool");
} else {
 console.log("Cold");
}
// Output: Cool

//Example 4: Login System
let username1 = "admin";
let password2 = "1234";
if (username === "admin" && password2 === "1234") {
 console.log("Login successful!");
} else {
 console.log("Invalid credentials");
}
// Output: Login successful!

//Nested Conditionals
//Example 1: Exam Results
let marks = 85;
if (marks >= 33) {
 if (marks >= 80) {
 console.log("Outstanding");
 } else {
 console.log("Pass");
 }
} else {
 console.log("Better luck next time!");
}
// Output: Outstanding

//Example 2: Age and Ticket Pricing
let age3 = 25;
let isStudent = true;
if (age3 < 18) {
 console.log("Child ticket: $5");
} else {
 if (isStudent) {
 console.log("Student ticket: $8");
 } else {
 console.log("Adult ticket: $12");
 }
}
// Output: Student ticket: $8

//Example 3: Number Classification
let num4 = 15;
if (num4 > 0) {
 if (num4 % 2 === 0) {
 console.log("Positive even number");
 } else {
 console.log("Positive odd number");
 }
} else if (num4 < 0) {
 console.log("Negative number");
} else {
 console.log("Zero");
}
// Output: Positive odd number

//Warning
//Too many nested levels make code hard to read:
// Avoid this!
if (condition1) {
 if (condition2) {
 if (condition3) {
 if (condition4) {
 // Too deep!
 }
 }
 }
}

//Logical Operators
//1. Logical AND ( && )
//Example 1: Driver Eligibility
let age4 = 25;
let hasLicense = true;
if (age4 >= 18 && hasLicense) {
 console.log("Can drive");
} else {
 console.log("Cannot drive");
}
// Output: Can drive
// Both conditions are true: 25 >= 18 (true) AND hasLicense (true)

//Example 2: Grade Range
let score2 = 85;
if (score2 >= 80 && score2 <= 100) {
 console.log("Grade A");
}
// Output: Grade A
// 85 >= 80 (true) AND 85 <= 100 (true) → Both true

//Example 3: Login Validation
let username2 = "admin";
let password3 = "secret";
if (username2 === "admin" && password3 === "secret") {
 console.log("Access granted");
} else {
 console.log("Access denied");
}
// Output: Access granted

//Example 4: Weekend and Good Weather
let isWeekend1 = true;
let isSunny = true;
if (isWeekend1 && isSunny) {
 console.log("Let's go to the beach!");
}
// Output: Let's go to the beach!

//2. Logical OR ( || )
//Example 1: Weekend Check
let day1 = "Saturday";
if (day1 === "Saturday" || day1 === "Sunday") {
 console.log("It's the weekend!");
}
// Output: It's the weekend!
// First condition is true, so result is true

//Example 2: Free Admission
let age5 = 65;
if (age5 < 5 || age5 > 60) {
 console.log("Free admission");
} else {
 console.log("Regular price");
}
// Output: Free admission
// age > 60 is true (65 > 60)

//Example 3: Holiday or Birthday
let isHoliday = false;
let isBirthday = true;
if (isHoliday || isBirthday) {
 console.log("Day off!");
}
// Output: Day off!
// isBirthday is true

//Example 4: Emergency Contact
let isEmergency = true;
let isVIP = false;
if (isEmergency || isVIP) {
 console.log("Priority access");
}
// Output: Priority access

//3. Logical NOT ( ! )
//Example 1: Not Logged In
let isLoggedIn = false;
if (!isLoggedIn) {
 console.log("Please log in");
}
// Output: Please log in
// !false = true

//Example 2: Not a Weekend
let isWeekend = false;
if (!isWeekend) {
 console.log("Time to work!");
}
// Output: Time to work!

//Example 3: Inverting Conditions
console.log(!(5 > 3)); // false (inverts true)
console.log(!(10 < 2)); // true (inverts false)
console.log(!true); // false
console.log(!false); // true

//Example 4: Not Empty
let username6 = "";
if (!username6) {
 console.log("Username is required");
}
// Output: Username is required
// empty string is falsy, !falsy = true
//Example 1: Voting Eligibility
let age6 = 25;
let isCitizen = true;
let hasVoted = false;
if (age6 >= 18 && isCitizen && !hasVoted) {
 console.log("Eligible to vote");
}
// Output: Eligible to vote
// age >= 18 (true) AND isCitizen (true) AND !hasVoted (true) = true

//Example 2: Discount Eligibility
let age7 = 70;
let isStudent1 = false;
if (age7 > 60 || isStudent1) {
 console.log("10% discount applies");
}
// Output: 10% discount applies
// age > 60 is true

//Example 3: Access Control
let isAdmin = false;
let isModerator = true;
let isOwner = false;
if (isAdmin || isModerator || isOwner) {
 console.log("Access granted");
}
// Output: Access granted

//Example 4: Complex Validation
let temperature = 25;
let isRaining = false;
if ((temperature > 20 && temperature < 30) && !isRaining) {
 console.log("Perfect weather for a picnic!");
}
// Output: Perfect weather for a picnic!

//Operator Precedence
//1. ! (NOT) - highest precedence
//2. && (AND)
//3. || (OR) - lowest precedence
let result = true || false && false;
// Evaluates as: true || (false && false)
// = true || false
// = true
// Use parentheses for clarity
let clearer = (true || false) && false; // = false

//Truthy and Falsy Values
//Example 1: Checking String
let username7 = "";
if (username7) {
 console.log("Welcome, " + username7);
} else {
 console.log("Please enter a username");
}
// Output: Please enter a username
// Empty string is falsy

//Example 2: Checking Numbers
let score3 = 0;
if (score3) {
 console.log("You have " + score3 + " points");
} else {
 console.log("No points yet");
}
// Output: No points yet
// 0 is falsy

//Example 3: Multiple Checks
if ("hello") {
 console.log("Truthy!"); // This runs
}
if (0) {
 console.log("This won't run"); // 0 is falsy
}
if ("") {
 console.log("This won't run"); // Empty string is falsy
}
if ([]) {
 console.log("Arrays are truthy!"); // This runs
}
// Output:
// Truthy!
// Arrays are truthy!

//Example 4: Practical Use
let userInput = prompt("Enter your name:");
if (userInput) {
 alert("Hello, " + userInput);
} else {
 alert("You didn't enter a name");
}
// If user enters nothing or cancels, empty string is falsy

//The Switch Statement
//Syntax
switch (expression) {
 case value1:
 // code if expression === value1
 break;
 case value2:
 // code if expression === value2
 break;
 default:
 // code if no cases match
}

//Example 1: Traffic Ligh
let signal1 = "yellow";
switch(signal1) {
 case "red":
 console.log("Stop");
 break;
 case "yellow":
 console.log("Caution");
 break;
 case "green":
 console.log("Go");
 break;
 default:
 console.log("Invalid Signal");
}
// Output: Caution

//Example 2: Day of the Week
let day2 = 3;
switch(day2) {
 case 1:
 console.log("Monday");
 break;
 case 2:
 console.log("Tuesday");
 break;
 case 3:
 console.log("Wednesday");
 break;
 case 4:
 console.log("Thursday");
 break;
 case 5:
 console.log("Friday");
 break;
 default:
 console.log("Weekend");
}
// Output: Wednesday

//Example 3: Multiple Cases for Same Code
let day = "Saturday";
switch(day) {
 case "Saturday":
 case "Sunday":
 console.log("Weekend!");
 break;
 case "Monday":
 case "Tuesday":
 case "Wednesday":
 case "Thursday":
 case "Friday":
 console.log("Weekday");
 break;
 default:
 console.log("Invalid day");
}
// Output: Weekend!

//Example 4: Grade Feedback
let grade1 = "B";
switch(grade1) {
 case "A":
 console.log("Excellent work!");
 break;
 case "B":
 console.log("Good job!");
 break;
 case "C":
 console.log("You passed");
 break;
 case "D":
 console.log("Needs improvement");
 break;
 case "F":
 console.log("Failed");
 break;
 default:
 console.log("Invalid grade");
}
// Output: Good job!

//Example 5: What Happens Without break
let signal = "yellow";
switch(signal) {
 case "yellow":
 console.log("Caution");
 // Missing break!
 case "green":
 console.log("Go");
 break;
 default:
 console.log("Invalid");
}
// Output:
// Caution
// Go
// (Falls through to next case!)

//Switch vs if-else if
// Better with switch
let color1 = "blue";
switch(color1) {
 case "red": /* ... */
 case "blue": /* ... */
}
// Better with if-else
let age8 = 25;
if (age8 < 18) { }
else if (age8 >= 18 && age8 < 65) { }
else { }

//User Interaction: alert() and prompt()
//1. alert()
Syntax
alert("Your message here");

//Example 1: Simple Message
alert("Welcome to our website!");

//Example 2: With Variables
let userName1 = "Alice";
alert("Hello, " + userName1 + "!");
// Shows: Hello, Alice!

//Example 3: With Template Literals
let score4 = 95;
alert(`Your score is ${score4}!`);
// Shows: Your score is 95!

//Example 4: Notification
alert("File has been deleted successfully");

//2. prompt()
let age9 = prompt("Enter your age:");
console.log(typeof age9); // "string"
// Convert to number
let ageNum = Number(age9);
console.log(typeof ageNum); // "number"

//Example 1: Getting a Name
let userName = prompt("What is your name?");
console.log("Hello, " + userName);

//Example 2: Getting Age with Conversion
let ageStr = prompt("Enter your age:");
let age10 = Number(ageStr);
if (age10 >= 18) {
 alert("You are an adult");
} else {
 alert("You are a minor");
}

//Example 3: With Default Value
let color = prompt("Favorite color?", "blue");
console.log(color);
// If user leaves empty and clicks OK, returns "blue"

//Example 4: Calculator
/*let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let sum = num1 + num2;
alert(`The sum is: ${sum}`);*/

//Combining prompt() with Conditionals
//Example 1: Temperature Check
let temp = Number(prompt("What's the temperature?"));
if (temp > 30) {
 alert("It's hot!");
} else if (temp > 20) {
 alert("It's warm");
} else {
 alert("It's cold");
}

//Example 2: Grade Calculator
let score = Number(prompt("Enter your score:"));
let grade;
if (score >= 90) {
 grade = "A";
} else if (score >= 80) {
 grade = "B";
} else if (score >= 70) {
 grade = "C";
} else {
 grade = "F";
}
alert(`Your grade is: ${grade}`);

//Example 3: Simple Login
let username = prompt("Enter username:");
let password = prompt("Enter password:");
if (username === "admin" && password === "1234") {
 alert("Login successful!");
} else {
 alert("Invalid credentials");
}

//Example 4: Number Guessing
let secretNumber = 7;
let guess = Number(prompt("Guess the number (1-10):"));
if (guess === secretNumber) {
 alert("Correct! You won!");
} else {
 alert("Wrong! The number was " + secretNumber);
}

//Practice Examples
//Example 1: Divisibility Checker
javascript
let num = Number(prompt("Enter a number:"));
if (num % 10 === 0) {
 console.log("Good");
} else {
 console.log("Bad");
}

//Example 2: User Profile
let name = prompt("What is your name?");
let age = prompt("What is your age?");
alert(`${name} is ${age} years old.`);

//Example 3: Quarterly Months
let quarter = Number(prompt("Enter quarter (1-4):"));
switch(quarter) {
 case 1:
 console.log("January, February, March");
 break;
 case 2:
 console.log("April, May, June");
 break;
 case 3:
 console.log("July, August, September");
 break;
 case 4:
 console.log("October, November, December");
 break;
 default:
 console.log("Invalid quarter");
}

//Example 4: Golden String
let str = prompt("Enter a string:");
if ((str[0] === 'A' || str[0] === 'a') && str.length > 5) {
 console.log("Golden string!");
} else {
 console.log("Not a golden string");
}

//Example 5: Largest of Three Numbers
let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));
let num3 = Number(prompt("Enter third number:"));
let largest;
if (num1 >= num2 && num1 >= num3) {
 largest = num1;
} else if (num2 >= num1 && num2 >= num3) {
 largest = num2;
} else {
 largest = num3;
}
alert(`The largest number is: ${largest}`);

//Example 6: Shopping Discount
let total = Number(prompt("Enter cart total:"));
if (total > 100) {
 let discount = total * 0.2; // 20% off
 total = total -- discount;
 alert(`20% discount applied! New total: $${total}`);
} else if (total > 50) {
 let discount = total * 0.1; // 10% off
 total = total -- discount;
 alert(`10% discount applied! New total: $${total}`);
} else {
 alert(`Total: $${total}`);
}

//Example 7: Leap Year Checker
let year = Number(prompt("Enter a year:"));
if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
 alert(`${year} is a leap year`);
} else {
 alert(`${year} is not a leap year`);
}

