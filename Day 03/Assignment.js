// Part A : IF-ELSE
//QUESTION 1 : Number Sign
let num = -5;

if (num > 0){
    console.log("positive number");
} else if ("num < 0")
{
   console.log("negative number");
} else {
    console.log("zero"); // OUTPUT :NEGATIVE NUMBER
}

//QUESTION 2 : Eligible for License

/*let age = 17;
if (age >= 18){
    console.log("eligible for license")
} else if ( age < 18){
    console.log("Not eligible for license")
} */

// QUESTION 3 : Grade Calculator

let marks = 85;
if (marks >= 90){
    console.log("Grade A")
} else if (marks >= 80){
    console.log("Grade B")
} else if (marks >= 70){
    console.log("Grade C")
} else if (marks >=60){
    console.log("Grade D")
} else {
    console.log("Grade F")
}

//Part B : Logical Operators
//QUESTION 4:

let username = "admin";
let password = "12345";

if (username === "admin" && password === "12345"){
    console.log("Login successful")
} else {
    console.log("Login failed")
}

//QUESTION 5 : Weekend Check

let day = "Monday";

if (day === "saturday" & "Sunday"){
    console.log("Weekend")
}  else {
    console.log("Weekday")
}

//QUESTION 6 : Ticket Pricing 

let age = 25;

  if (age < 12){
    console.log("Ticket Price : $5")
   } else if (age >= 12 && age < 60){
    console.log("Ticket price : $8")
  }
 else {
    console.log("Ticket price : $6 ");
}

// QUESTION 7 : Free Shipping

let orderTotal = 40;
let isPremium = true;

if (orderTotal > 50 || isPremium === true) {
    console.log("Free shipping");
} else {
    console.log("shipping charges apply");
}

// Part C : Nested Conditionals
//QUESTION 8 : Pass or Fail with Distinction

let marks1 = 75;

if(marks1 >=33 )
    if (marks1>=80){
        console.log("Pass with distinction");
} else {
    console.log("Pass");
} else {
    console.log("Fail");
} 

//QUESTION 9 : Temperature and Rain
let temperature = 25;
let isRaining = false;

if(temperature > 30){
    console.log("Hot day")
} else if ( temperature === 20-30){
    console.log("medium weather")
} else if ("if its raining"){
    console.log("Pleasant but rainy")
}
 else if ("if temperature < 20 ") {
    console.log("Cold day")
}("if not raining");{
    console.log("Perfect weather")
}
// Part D : Switch Statement
// QUESTION 10: Day of week

let dayNum = 3;

switch (dayNum){
    case 1: 
    console.log("Monday")
    break;
    case 2 :
        console.log("Tuesday")
     break;
     case 3:
        console.log("wednesday")
        break;
      case 4: 
      console.log("Thursday") 
      break;
    case 5:
        console.log("Friday") 
        break;
        case 6: 
        console.log("saturday")
        break;
        case 7:
            console.log("sunday")
            break;
            default:
   console.log("Invalid day number");
}

//QUESTION 11: Traffic Light
let signal = "yellow";

switch (signal) {
    case  "red" :
    console.log("Stop");
    break;
    case  "yellow" :
    console.log("Slow down");
    break;
    case  "green" :
    console.log("Go");
    break;
    default :
    console.log("Invalid signal");
}

//QUESTION 12 : Month to season

let month = 7;

switch (month) {
  case 12:
  case 1:
  case 2:
    console.log("Winter");
    break;

  case 3:
  case 4:
  case 5:
    console.log("Spring");
    break;

  case 6:
  case 7:
  case 8:
    console.log("Summer");
}

//Part E : Truthy and Falsy
//QUESTION 13: Username check

let username1 = "";

if(username1) {
    console.log("welcome" + username1);
} else {
    console.log("please enter a username")
}

// QUESTION 14 : Score Check

let score = 0;

if (score) {
  console.log("Score: " + score);
} else {
  console.log("No score yet");
}

// Part E: Combining Everything
//QUESTION 15 : Voting eligibility
let age1 = 20;
let isCitizen = true;
let hasVoted = false;

if (age >= 18 && isCitizen && !hasVoted) {
  console.log("Eligible to vote");
} else {
  console.log("Not eligible to vote");
}

//  QUESTION 16 : Discount Calculator

let total = 120;
let isPremium1 = false;
let discount = 0;

if (isPremium1) {
  discount = 0.20;
} else if (total > 100) {
  discount = 0.15;
} else if (total > 50) {
  discount = 0.10;
}

let finalAmount = total - (total * discount);
console.log("Final amount: $" + finalAmount);

// QUESTION 17 : Number Checker

//let num1 = 15;

//if (num1 %3 == 0 && num1 %5 ==0 ){
    console.log("FizzBuzz");
//} else if (num1 %3 == 0 ){
    console.log("Buzz")
//} else if (num1 %5 == 0){
    console.log("Buzz")
//}else {
    console.log("print the number")
//}

//Part G: User Interaction
// QYESTION 18:  Age Input
let age2 = Number(prompt("Enter your age:"));

if (age2 >= 18) {
  alert("You are eligible to vote");
} else {
  alert("You are not eligible to vote");
}

// QUESTION 19: Simple Calculator

/*let num1 = Number(prompt("Enter the first number:"));
let operator = prompt("Enter an operator (+, -, *, /):");
let num2 = Number(prompt("Enter the second number:"));

let result;

switch (operator) {
  case "+":
    result = num1 + num2;
    alert("Result: " + result);
    break;

  case "-":
    result = num1 - num2;
    alert("Result: " + result);
    break;

  case "*":
    result = num1 * num2;
    alert("Result: " + result);
    break;

  case "/":
    if (num2 !== 0) {
      result = num1 / num2;
      alert("Result: " + result);
    } else {
      alert("Cannot divide by zero");
    }
    break;

  default:
    alert("Invalid operator");
}*/

//  QUESTION 20 : Number Guessing
let secretNumber = 7;
let guess = Number(prompt("Guess the number:"));

if (guess === secretNumber) {
  alert("Congratulations!");
} else if (guess > secretNumber) {
  alert("Too high!");
} else if (guess < secretNumber) {
  alert("Too low!");
} else {
  alert("Invalid input");
}

//Part H : Challenge problems
// QUESTION 21 :
let str = "Amazing";

if ((str[0] === 'A' || str[0] === 'a') && str.length > 5) {
    console.log("Golden string");
} else {
    console.log("Not a golden string");
}

//QUESTION 22: largest of three
let num1 = 45;
let num2 = 67;
let num3 = 52;

if (num1 >= num2 && num1 >= num3) {
    console.log("Largest: " + num1);
} else if (num2 >= num1 && num2 >= num3) {
    console.log("Largest: " + num2);
} else {
    console.log("Largest: " + num3);
}

//QUESTION 23 : QUARTERLY MONTHS
let quarter = 2;

switch (quarter) {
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

//QUESTION 24 : DIVISIBILITY BY 10
let num5 = prompt("Enter a number:");
num = Number(num5);

if (num5 % 10 === 0) {
    console.log("Good");
} else {
    console.log("Bad");
}

//QUESTION 25: MULTIPLE OF 7
let num4 = 14;

if (num % 7 === 0 && num % 2 === 0) {
    console.log("Special number");
} else if (num % 7 === 0 && num % 2 !== 0) {
    console.log("Lucky number");
} else {
    console.log("Regular number");
}
























