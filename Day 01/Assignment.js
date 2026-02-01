// Part  A : Variable Declaration and data types
// QUESTION 1 : Create variables

let firstname = "zaid";
let age1 = 20;
let isstudent = true;
let favouritecolor = "black";
let numberofsiblings = 2;

console.log(firstname , age1 , isstudent , favouritecolor, numberofsiblings);

// Question 2 : Type Checking 

 console.log(typeof(firstname )) ;
console.log(typeof(age1));
console.log(typeof(isstudent));
console.log(typeof(favouritecolor));
console.log(typeof(numberofsiblings));

// QUESTION 3 : UNDERSTANDING Undefined and Null

//let score;
//console.log(score);
//console.log(typeof(score));

let winner = null;
console.log(winner);
console.log(typeof(winner));

//  QUESTION 4 : Working with Strings 

let firstName = "habeeb"
let LastName = "zaid";
let fullname = "Habeeb Zaid"
console.log(fullname);

// QUSTION 5 : Type Conversion 

/*let a = "5";
let b = 3;
let result = a + b ;
console.log(result);
console.log(typeof(result)); //string*/

// Part B : Arthematic Operations
// QUESTION 6 : Basic Calculator 

let num1 = 45;
let num2 = 12;

let sum = num1 + num2;
console.log(sum);

let difference = num1 - num2;
console.log(difference);

let product = num1 * num2;
console.log(product);

let quotient = num1 / num2;
console.log(quotient);

let remainder = num1 % num2;
console.log(remainder);

// QUESTION 7 : Temperature Converter

let celsius = 25
let fahrenheit = (celsius * 9/5) + 32;

// Temperature Converter: Celsius to Fahrenheit
console.log(`${celsius}°C is equal to ${fahrenheit}°F`);

//QUESTION 8: Circle Calculations 
let radius =7;

// Calculate circumference and area
let circumference = 2*Math.PI*radius;
let area = Math.PI*radius;

// Log results rounded to 2 decimal places
console.log(`circumference: ${circumference.toFixed(2)}`);
console.log(`Area: ${area.toFixed(2)}`);

// QUESTION 9 : Shopping Bill Calculator

let notebooks = 3 * 45;
let pens = 2 * 15;
let backpack = 850;

let subtotal = notebooks + pens + backpack;

 let discount = subtotal * 0.10;

 let finaltotal = subtotal - discount;

 console.log(subtotal);
 console.log(discount);
 console.log(finaltotal);

 //QUESTION 10 : Even or Odd Checker

 //number = 17;

 /*if (number % 2 === 0) {
    console.log("Even")
 else {
     console.log("Odd");
 }*/

 // Part C : Operator Precedence 
  // QUESTION 11 : Predict the output

 let result1 = 10 + 5 * 2;
 console.log(result1);

 let result2 = (10+5)*2;
 console.log(result2);

 let result3 = 20 / 4 + 3 * 2;
 console.log(result3);

 let result4 = 2 ** 3 + 5 ;
 console.log(result4);

 let result5 = (8+2)/ 5 * 3;
 console.log(result5);

 // QUESTION 12 : Fix the Expresssion

 // given let result = 10 + 20 * 5 / 3;

 let result6 = (10 + 20) * 5 /3;
 console.log(result6);

// QUESTION 13 : Create a Formula

// Create a Formula using operator precedence

let finalresult = (((15 + 5)* 3)- 10) /4;
console.log(finalresult);

// Part D : Assignment Operators 
// QUESTION 14 : Bank account stimulation 

let balance = 5000;
console.log(`Initial balance: ${balance}`);

// Receive salary
balance += 15000;
console.log(`After salary credit: ${balance}`);

//pay rent
balance -= 8000;
console.log(`After Rent payment: ${balance}`);

// Get bonus 
balance += 5000;
console.log(` After Bonus credit: ${balance}`);

//Shopping expense
balance -= 3000;
console.log(` After shopping: ${balance}`);

// final balance
console.log(`final balance: ${balance}`);

// Part E : Increment and Decrement Operators 
//QUESTION 16 : Pre vs Post Increment 

/*let x = 10;
let y = x++;
console.log("x:" , x ,  "y" , y);

let a = 10;
let b = ++a;
console.log("a", a , "b" , b);*/

//QUESTION 17: Countdown Timer
 countdown = 10;

 countdown --;
 console.log(countdown);

countdown --;
 console.log(countdown);

countdown --;
 console.log(countdown);

countdown --;
 console.log(countdown);

countdown --;
 console.log(countdown);

countdown --;
 console.log(countdown);

countdown --;
 console.log(countdown);

countdown --;
 console.log(countdown);

countdown --;
 console.log(countdown);

countdown --;
 console.log(countdown);

//      QUESTION 18 :  The tricky Problem 


let num = 5;
console.log(`Initial: num = ${num}`);

// line 2
let newNum = num++;
console.log(`After line 2: num = ${num}, newNum = ${newNum}`);

// line 3
 ++num;
 console.log(` After line 3 : num = ${num}, newNum = ${newNum}`);

 // Part F : Working with NaN 
//QUESTION 19 : Understanding NaN;

 let result7 =   0  /  0;
 console.log(result7);

 let result8 = "hello"  * 5;
 console.log(result8);

 let result9 = NaN + 10 ;
console.log(result9);

let result10 = Math.sqrt(-1);
console.log(result10);

console.log(typeof(NaN));

//  QUESTION 20 : Detecting NaN

let value1 = 100;
console.log(Number.isNaN(value1)); // false

let value2 = "test" / 2 ;
console.log(Number.isNaN(value2)); //true
let value3 = 0 / 0;
console.log(Number.isNaN(value3)); // true

let value4 = "123";
console.log(Number.isNaN(value4)); //false

// Part G : Real world Applications 

let math = 85;
let science = 92;
let English = 78;
let History = 88;
let Computer = 95;

let average= (math + science + English + History + Computer) / 5 ;

console.log(` your average grade is ${average}`);

// QUESTION 22 : Age Calculator

let currentyear = 2025;
 let birthyear = 2005;
 let age2 = currentyear - birthyear;

 console.log(`In, ${currentyear}, you are ${age2}, years old`);

 // Part H : Challenge Problems 
// QUESTION 23 : Swap values between a Third Variable

//
let a = 10;
let b = 20;

// swapping using arithematic operators 
a = a + b ;
b = a - b;
a= a - b;

//log results
console.log(a , b);

//QUESTION 24: Digit Sum Calculator

let number = 456;

let firstdigit = Math.floor(number / 100);

let remaining = number % 10 ;

let secondDigit = Math.floor(remaining / 10);

let lastdigit = remaining % 10;

let digitsum = firstdigit + secondDigit + lastdigit ;

console.log(`sum of digits of ${number} is ${digitsum}`);












