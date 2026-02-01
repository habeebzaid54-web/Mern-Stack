// Day 08 notes Modern Java Script Features
// 1. keyword
// example 1 student objects
 const student = {
      name: "Alex",
      eng:95,
      math:93,
      phy:97,
      getAvg(){
        let avg = (this.eng + this.math + this.phy)/3;
        console.log(`${this.name} got avg marks = ${avg}`);
      }
};

student.getAvg(); //Output: Alex got avg marks = 95

//Example 2: Bank Account

const account = {
    holder: "Sarah",
    balance: 5000,
    deposit(amount){
        this.balance += amount;
        console.log(`${this.holder} deposited$${amount}. New balance $${this.balance}`);
    }
};

account.deposit(500); //Sarah deposited $500. New balance: $5500

//Example 3: Shopping Cart
 const cart = {
 items: ["Apple", "Banana"],
 total: 2,
 addItem(item) {
 this.items.push(item);
 this.total = this.items.length;
 console.log(`Added ${item}. Total items: ${this.total}`);
 }
};
cart.addItem("Orange"); // Added Orange. Total items: 3

 // 2. Exception Handling : Try & catch

  // How try-catch Works

  try {
    // Code that might cause an error
  } catch (err) {
    //Code that runs if an error occurs
  }

// example 1 Handling Missing Variables
console.log("Program starts");

try {
  //  console.log(undefined Variable); //This doesn't exist!
} catch (err) {
    console.log("Caught an error: Variable not found");
}

console.log("Program continues"); // This runs!

//Example 2: Division Error

function divide(a, b) {
 try {
 if (b === 0) {
 throw "Cannot divide by zero!";
 }
 return a / b;
 } catch (err) {
 console.log("Error:", err);
 return null;
 }
}
console.log(divide(10, 2)); // 5
console.log(divide(10, 0)); // Error: Cannot divide by zero!

// Example 3: User Input Validation
function ValidateAge(age){
    try{
        if(age<0){
            throw "Age cannot be negative!";
        }
        if (age > 150){
            throw "Age seems unrealistic!";
        } 
        console.log(`Valid age:${age}`);
        }
        catch (err){
            console.log("Validation Error:",err);
         
        }
    }

    ValidateAge(25);// Valid age: 25
    ValidateAge(-5);// Validation Error: Age cannot be negative!
    ValidateAge(200);// Validation Error: Age seems unrealistic!

//3. Arror Functions 
 //Syntax Evolution
//Traditional Function:
const sum = function (a,b){
    return a + b;
};

//Arrow Function:
//const sum = (a,b) => {
   // return a + b ;
//};

// implicit return (Even Shorter!):
const sum1 = (a,b) => a + b;

// example 1 Basic Arrow Function
const greet = (name) => {
    return `Hello,${name}!`
};

console.log(greet("John")); // Hello, John!

//example 2 Implcit Return
const square = (num) => num * num;

console.log(square(5)); //25
console.log(square(10)); //100

// example 3 Single Parameter (No Parentheses Needed)

const double = num => num * 2;

console.log(double(7)); // 14

// Example 4: Multiple Statements

const calculateTotal = (price, tax) => {
 let total = price + (price * tax);
 return total;
};
console.log(calculateTotal(100, 0.1)); // 110

//Example 5: Array Methods with Arrow Functions

let numbers = [1,2,3,4,5];

let doubled = numbers.map(num => num*2);
console.log(doubled); //[2, 4, 6, 8, 10]

let evens = numbers.filter(num => num% 2===0);
console.log(evens); //[2, 4]

//4. Timing Events: setTimeout & setInterval

//Example 1: Simple Delay
console.log("Starting...");

setTimeout (() => {
    console.log("This appears after 3 seconds");
},3000);

console.log("Countinuing...");

// Output:
// Starting...
// Continuing...
// This appears after 3 seconds

// Example 2: Delayed Greeting

function greetUser(name) {
 setTimeout(() => {
 console.log(`Welcome back, ${name}!`);
 }, 2000);
}
greetUser("Alice"); // Appears after 2 seconds

//Example 3: Repeating Counter

let count = 0;

let id = setInterval(() => {
    count++;
    console.log("Counter stopped!");

    if(count ===5){
        clearInterval(id); // Stop after 5 times
    }
},1000);

// example 4 Clock Display

let seconds = 0;

/*setInterval(() => {
    seconds++;
    console.log(`Elapsed time: ${seconds}seconds`);
},1000);*/

// Example 5: Stopping an Interval

let intervalId = setInterval(() => {
 console.log("Repeating message...");
}, 2000);
// Stop it after 10 seconds
setTimeout(() => {
 clearInterval(intervalId);
 console.log("Interval stopped!");
}, 10000);

//5.this with Arrow Functions
const student1 = {
 name: "Alex",
 marks: 95,

 getName: function() {
 return this.name; // Works! 'this' = student
 },

 getMarks: () => {
 return this.marks; // Doesn't work! 'this' = global scope
 }
};
console.log(student1.getName()); // "Alex"
console.log(student1.getMarks()); // undefined

//Example 2: Arrow Functions in Callbacks

const user1 = {
 name: "Sarah",
 greet: function() {
 // Regular function loses 'this' in setTimeout
 setTimeout(function() {
 console.log(`Hello ${this.name}`); // undefined!
 }, 1000);
 }
};
user1.greet();

//Example 3: Solution with Arrow Function

const user = {
 name: "Sarah",
 greet: function() {
 // Arrow function keeps 'this' from parent
 setTimeout(() => {
 console.log(`Hello ${this.name}`); // Works!
 }, 1000);
 }
};
user.greet(); // Hello Sarah (after 1 second)

//Example 4: Practical Use Case

/*const counter = {
 count: 0,
 start: function() {
 // Arrow function maintains 'this' reference to counter
 setInterval(() => {
 this.count++;
console.log(this.count);
 }, 1000);
 }
};
counter.start(); // Counts: 1, 2, 3, 4...*/

//Example 5: When NOT to Use Arrow Functions

const calculator = {
 value: 0,

 // DON'T use arrow function for object methods
 add: (num) => {
 this.value += num; // Won't work!
 },

 // DO use regular function for object methods
 subtract: function(num) {
 this.value -= num; // Works!
 }
};
