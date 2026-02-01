// REPL PATTERN EXAMPLE
// read write print evaluate

sum =1 + 2 ;
console.log(sum);

 quotient = 5 * 10;
console.log(quotient);


// Declaring and Assigning the variables
 Name = "Tony Stark";
  isStudent = true;

console.log(age1 , Name , isStudent);


score1 = 95;
console.log(score1);

//Assignment operator

x = 10 ;
console.log(x);

// Data types
// 1. number

let age = 23;
let price = 99.99;
let temperature = -15;
let distance = 1.5e6;
 console.log(typeof(age));
 console.log(typeof(price));
 console.log(typeof(temperature));
 console.log(typeof(distance));

// 2. string 

let name = "Tony stark" // double quotes;
let greeting = "Hello world";  //single quotes
let message = 'Welcome, ${name}'; // Template literals (backtricks)

// template literals allows embedded exptesiions
let age = 23;
let info = `I am ${age} years old`; // output: "I am 23 years old"

// 3. Boolean

let isStudent = true;
let isLoggedin = false;
let haspermission = true;

// often used in conditions
if  (isStudent) {
    console.log("Student discount applied")
}

// 4. undefined 

let score; // undefined
console.log(typeof(score)); // "undefined"

//  This is different from not declaring a variable at all
console.log(randonvar); //error: randomvar is not defined

//5. Null

let data  = null;     // Explicitly saying "this has no value right now"

// Common use case
let user = null; //No user logged in yet

// Later, when user logs in
user = {name : "Alice", id:101};

//6. BigInt

let bigNumber = 9007199254740991n;    // Note the 'n' at the end
let huge = 12345678901234567890n;

//7. symbol

let id1 = symbol('id');
let id2 = symbol('id');
console.log(id1 === id2); //false - each symol is unique

// Checking data types

console.log(typeof(25)); // number
console.log(typeof("hello")); //string
console.log(tyoeof(true)); //boolean
console.log(typeof(undefined));  //undefined
console.log(typeof(null)); //object this is a java script quirk!
console.log(typeof(123n)); //"bigint"

//Arithmetic Operations
//Basic Operators

//1. Addition
let sum =  5 + 3; // 8
let result = 10 + 20 + 5; // 35

// 2. subtraction 

let difference = 10 - 3 ; // 7
let result = 50 - 25 ; //25

// 3 . multiplication

let  product  = 4 * 5; // 20
let area = 10 * 20; // 200

// 4. division

let quotient = 20 / 4; //5
let half = 10 / 2 ; // 5
let decimal = 7 / 2; //3.5

//5. modulo

let remainder = 12 % 5; // 2 (12 / 5 = 2 remainder 2)
let check = 10 % 3; // 1  (10 ÷ 3 = 3 remainder 1)
let even = 8 % 2; // 0 (no remainder - 8 is even)

// Practical use: Check if a number is even or odd

let number = 7;
if (number % 2 === 0 ){
     console.log("Even")
} else {
    console.log("Odd") //this will create
}

//6. Exponentiation 

let squared = 5**2 ; // 25 (5 squared)
let cubed = 2 ** 3 // 8 (2 cubed)
let power = 10 ** 3; // 1000(10 to the power of 3)


//Combining Operations

let result = 5 +  3  *  2;  // 11 (not 16!)
// Multiplication happens first (operator precedence)


let complex = =  ( 5 + 3)  *  2;   // 16
// Parentheses force addition first

//String Concatenation with +

let firstName ="Tony" ;
 let lastName =  "Stark";
let fullName = firstName  + " " + lastName ;    // "Tony Stark"
let age =23 ;
let message  =  "I am "   + age + " years old" ;    // "I am 23 years old"


//NaN (Not-a-Number)

// Dividing zero by zero

let result1  = 0  /  0;  // NaN

// Invalid mathematical operations

let result2 = Math .sqrt( -1)  ;  // NaN (square root of negative)

// Converting non-numeric strings to numbers
let result3 = Number ("abc"); //NaN
let result4 = parsenint("hello"); //NaN

// Operations with undefined

let x; 
let result4 = x * 5; //NaN

//1. NaN Propagates

let x  =NaN;
console.log(x + 1); //NaN
console.log(x + 1);// NaN
console.log(x / 2);//NaN
console.log(x - 10);//NaN

//2. Type of NaN is "number"

console.log((typeof NaN) ); ;    // "number"
//This is a quirk of JavaScript!

//3. NaN is Not Equal to Itself

console.log(NaN === NaN); //FALSE
console.log(NaN === NaN); //FALSE

// To check if a value is NaN, use:
console.log(isNaN(NaN)); // TRUE
console.log(Number.isNaN(NaN)); //TRUE (MORE RELIABLE)

//Checking for NaN

let value = 0 / 0;
// Method 1: isNaN() - converts value to number first

console.log(isNaN(value)); // true
// Method 2: Number.isNaN() - doesn't convert (recommended)

console.log(Number.isNaN(value)); // true
// Why Number.isNaN() is better:
console.log(isNaN("hello")); // true (converts "hello" to number first)
console.log(Number.isNaN("hello")); // false (doesn't convert)


// Example 1: Multiplication before addition
let result1 = 5 + 3 * 2;
// Step 1: 3 * 2 = 6
// Step 2: 5 + 6 = 11
console.log(result1); // 11

// Example 2: Using parentheses to change order
let result2 = (5 + 3) * 2;
// Step 1: (5 + 3) = 8
// Step 2: 8 * 2 = 16
console.log(result2); // 16

// Example 3: Complex expression
let result3 = (5 + 2) / 7 + 1 * 2;
// Step 1: (5 + 2) = 7
// Step 2: 7 / 7 = 1
// Step 3: 1 * 2 = 2
// Step 4: 1 + 2 = 3
console.log(result3); // 3

// Example 4: Exponentiation has high precedence
let result4 = 2 + 3 ** 2;
// Step 1: 3 ** 2 = 9
// Step 2: 2 + 9 = 11
console.log(result4); // 11

// Example 5: Same precedence, left to right
let result5 = 10 / 2 * 3;
// Step 1: 10 / 2 = 5 (left to right)
// Step 2: 5 * 3 = 15
console.log(result5); // 15

//Assignment Operators

let x = 10; // Assigns 10 to x

//Compound Assignment Operators
//Addition Assignment (+=)
let age = 20;
age += 5; // Same as: age = age + 5
console.log(age); // 25
// Equivalent to:
let score = 100;
score = score + 50; // 150
// vs.
score += 50; // 150 (shorter!)


//Subtraction Assignment (-=)
let balance = 1000;
balance -= 200; // Same as: balance = balance - 200
console.log(balance); // 800


//Multiplication Assignment (*=)
let price = 50;
price *= 2; // Same as: price = price * 2
console.log(price); // 100

//Division Assignment (/=)

let total = 100;
total /= 4; // Same as: total = total / 4
console.log(total); // 25

//Modulo Assignment (%=)

let number = 17;
number %= 5; // Same as: number = number % 5
console.log(number); // 2

//Exponentiation Assignment (**=)
let base = 2;
base **= 3; // Same as: base = base ** 3
console.log(base); // 8

// Accumulating a total
let total = 0;
total += 100; // Add first item
total += 250; // Add second item
total += 75; // Add third item
console.log(total); // 425
// Doubling a value multiple times
let value = 5;
value *= 2; // 10
value *= 2; // 20
value *= 2; // 40

//Post-increment (variable++)
let count = 5;
let result = count++;
console.log(result); // 5 (uses old value)
console.log(count); // 6 (now incremented)
// Step by step:
// 1. result = count (result gets 5)
// 2. count = count + 1 (count becomes 6)

//Pre-increment (++variable)
let count = 5;
let result = ++count;
console.log(result); // 6 (uses new value)
console.log(count); // 6 (incremented)
// Step by step:
// 1. count = count + 1 (count becomes 6)
// 2. result = count (result gets 6)

//Comparison Example
let x = 10;
let a = x++; // Post-increment
console.log(a); // 10 (old value)
console.log(x); // 11 (incremented)
let y = 10;
let b = ++y; // Pre-increment
console.log(b); // 11 (new value)
console.log(y); // 11 (incremented)

//Decrement Operator (--
let score = 10;
let result = score----;
console.log(result); // 10 (old value)
console.log(score); // 9 (decremented)

//Pre-decrement (--variable)
let score = 10;
let result = ----score;
console.log(result); // 9 (new value)
console.log(score); // 9 (decremented)

//Practical Example: The Tricky Case
let num = 5;
let newNum = num++; // newNum = 5, num = 6
newNum = ++num; // num = 7, newNum = 7
console.log(num); // 7
console.log(newNum); // 7
// Step by step:
// Line 2: newNum gets 5 (post-increment), then num becomes 6
// Line 3: num becomes 7 (pre-increment), then newNum gets 7

//Common Use Cases
//1. Loop Counters
let i = 0;
while (i < 5) {
 console.log(i);
}
 i++; // Increment after each iteration

 //2. Counting Down
 let countdown = 10;
while (countdown > 0) {
 console.log(countdown);
 countdown----; // Decrement
}
console.log("Blast off!");

//3. Simple Incrementing
let pageViews = 100;
pageViews++; // Now 101

//Pro Tips
//1. Avoid confusion: Don't use increment/decrement in complex expressions
// Bad (confusing)
 let x = 5;
 let y = x++ + ++x; // Hard to read!

 // Good (clear)
 let x = 5;
 x++;
 x++;
 let y = x + x;

 //2. Use standalone: Best used on their own line for clarity
// Preferred
 let count = 10;
 count++;
 console.log(count);

 // Avoid (unless you have a good reason)
 let result = count++ + ++count;

 
















            






