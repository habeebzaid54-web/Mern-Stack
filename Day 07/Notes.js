// Day 07
// Functions & Scopes

//1. Introduction to Functions
//Function Definition and Calling
//Function Definition :  tells JavaScript what the function should do
function sayHello(){
    console.log("Hello World!");
}

// Function Calling executes the function
sayHello(); //Output: Hello, World!

// example 1  Simple greeting function
function greet(){
    console.log("Welcome to JavaScript!");
} 

greet(); //  Output: Welcome to JavaScript!
greet(); // / Output: Welcome to JavaScript!

// example 2 Display a message
function showMessage(){
    console.log("Learning Functions is fun!");

}
 
showMessage(); // Output: Learning functions is fun!

// example 3  Multiple actions in one function
function introduction(){
    console.log("My name is JavaScript");
    console.log("I was created in 1995");
    console.log("I run in broesers");
}

introduction();
// Output:
// Output:
// My name is JavaScript
// My name is JavaScript
// I was created in 1995
// I was created in 1995
// I run in browsers

//2. Functions with Arguments\
// syntax 
function functionName(parameter1,parameter2){
    // code that uses the parameters
}

// example 1 personalized greeting

function greetUser(name){
    console.log("Hello, " +name+ "!");
}

greetUser("Alice"); //Output: Hello, Alice!
greetUser("Bob"); //Output: Hello, Bob!
greetUser("Charlie"); //Output: Hello, Charlie!

// example 2 Calculate sum of two numbers

function addNumbers(a,b){
    let sum = a + b;
    console.log("Sum is:" + sum);
}

addNumbers(5,3); // output: Sum is: 8
addNumbers(10,20); // output:Sum is :30

// example 3 calculate average of three numbers 
 function calcAverage(a,b,c) {
    let avg = (a + b + c)/3
    console.log(avg)
 }

 calcAverage(10,20,30); // output :20
 calcAverage(85,90,95); //output: 90

 // example 4 create personalised messages
 function createMessage(name,age) {
    console.log(name + "is" + age + " years old");
 }

 createMessage("Sarah",25); // output: Sarah is 25 years old
 createMessage("Tom", 30); // output : Tom is 30 years old

 // example 5 calculate rectangle area
 function calculateArea(length,width) {
    let area = length * width;
    console.log("Area is: " +area);
 }

 calculateArea(5,10);    // Output: Area is: 50
 calculateArea(7,3);     // Output: Area is: 21

 //3. The return Keyword
// example 1 return sum of two numbers

function sum (a,b){
    return a + b;
}

let result = sum (10,5);
console.log(result); // ouput : 15

let total = sum(100,200)
console.log(total); // output : 300

// example 2 return product of two numbers

function multiply(x,y) {
    return x * y;
}

let answer = multiply(4,5);
console.log(answer); //Output: 20

console.log(multiply(3,7)); // Output: 21

// example 3 code after return never runs

function test(){
    return 10;
    console.log("This will never print");
    return 20; //This is also ignored
}

let value = test();
console.log(value); // output:10

// example 4 using return value in calculations
function getprice() {
    return 50;
}

let price =  getprice();
let tax = price * 0.1;
let total1 = price + tax;
console.log(total1); //Output: 55

//Example 5: Return string

function getGreeting(name) {
 return "Hello, " + name;
}
let message = getGreeting("Alice");
console.log(message); // Output: Hello, Alice
console.log(getGreeting("Bob")); // Output: Hello, Bob

//4. Understanding Scope

//Function Scope
//Example 1: Basic function scope
function showScore(){
    let score = 100; //Function scope
    console.log(score); //Works!
}

showScore(); //Output: 100
//console.log(score); // Error :score is not defined

// example 2 : Each function has its own scope

function func1(){
    let x = 10;
    console.log(x); //10
}

function func2(){
    let x = 20;
    console.log(x); // 20
}
 
func1 (); // output: 10
func2 (); // output:20

//Block Scope

//Example 3: Block scope with if statement
if (true){
    let temp = 42;
    console.log(temp); // works:42
}

//console.log(temp);  // error: temp is not defined

// example 4 block scope with loops

for (let i=0; i<3; i++){
    console.log(i); //0,1,2
}

console.log(i) //Error: i is not defined

// Example 5: Block scope with curly braces
{
    let secret = "Hidden";
    console.log(secret); //Works: Hidden
}

console.log(secret); // Error: secret is not defined

// 5. Lexical Scope
// example 1 inner function accessing outer variable

function outerHeight(){
  let x = 5;

  function inner(){
    console.log(x); // inner an see 'x'
  }
  inner()
}


outer(); // output:5

//Example 2: Multiple levels of nesting
function level1(){
    let a = 10;

    function level2(){
        let b = 20;

        function level3(){
            console.log(a); // can see 'a'
            console.log(b); // can see 'b'
        }
        level3();
    }
    level2();
}

level1();
// output:
//10
//20

//Example 3: Outer cannot access inner variables
function outer() {
 function inner() {
 let secret = "Hidden";
 }

 inner();
 console.log(secret); // Error: secret is not defined
}
outer();

//Example 4: Using outer parameters in inner function
function greet(name){
    function createMessage(){
        return "Hello, " + name;
    }

    console.log(createMessage());
}

greet("Alice"); // output: Hello, Alice

// 6. Function Expressions
// example 1  Basic function expression

function multiply(a, b) {
    return a * b;
}
console.log(multiply(4, 5)); // Output: 20
console.log(multiply(10, 3)); // Output: 30

//Example 2: Function expression with greeting
javascript
const sayHi = function(name) {
 console.log("Hi, " + name + "!");
};
sayHi("Tom"); // Output: Hi, Tom!
sayHi("Sarah"); // Output: Hi, Sarah!

//Example 3: Arrow function (modern syntax)
const square = (num) => {
 return num * num;
};
console.log(square(5)); // Output: 25
console.log(square(10)); // Output: 100

//Example 4: Storing different functions

const add = function(a,b){
    return a + b;
};

const subtract =  function(a,b){
    return a - b;
};

console.log(add(10,5)); // output:15
console.log(subtract(10,5)) ; // 5

// 7. Higher-Order Functions

// example 1 : Function accepting another function 
function repeatTask(func,n){
    for (let i=0; i<n; i++){
        func()
    }
}

constalertUser=()=> {
    console.log("Alert");
};

repeatTask(alertUser,3);
//output:
// Alert!
// Alert!
// Alert!

// example 2 Apply discount to price

function applyDiscount(price,discountfunc){
    return discountfunc(price);
}

const tenpercent = (price)=> price*0.9;
consttwentypercent = (price) => price * 0.8;

console.log(applyDiscount(100,tenpercent)); // output:90
console.log(applyDiscount(100,twentypercent)); // output:80

// example 3 execute different operations
function calculate(a,b,operation){
    return operations(a,b);
}

function add2(x, y) {
    return x + y;
}
const multiply2 = (x,y) => x*y;

console.log(calculate(5,3,add2)); // output : 8
console.log(calculate(5,3,multiply2)); // output:15

//Example 4: Process array elements

function processArray(arr, processor) {
 for (let i = 0; i < arr.length; i++) {
 processor(arr[i]);
 }
}
const printDouble = (num) => {
 console.log(num * 2);
};
processArray([1, 2, 3], printDouble);
// Output:
// 2
// 4
// 6


//8. Methods
//Traditional Syntax
const car = {
 brand: "Tesla",
 start: function() {
 console.log("Engine on");
 },
 stop: function() {
 console.log("Engine off");
 }
};
car.start(); // Output: Engine on
car.stop(); // Output: Engine off

//Modern Shorthand Syntax (Preferred)
const mathTools = {
 add(a, b) {
 return a + b;
 },
 subtract(a, b) {
 return a - b;
 }
};
console.log(mathTools.add(5, 3)); // Output: 8
console.log(mathTools.subtract(10, 4)); // Output: 6

//example 1  Calculator object
const calculator = {
 add(a, b) {
 return a + b;
 },
 multiply(a, b) {
 return a * b;
 }
};
console.log(calculator.add(10, 5)); // Output: 15
console.log(calculator.multiply(4, 7)); // Output: 28

//Example 2: Person object with methods
const person = {
 name: "Alice",
 greet() {
 console.log("Hello, I am " + this.name);
 },
 sayAge(age) {
 console.log("I am " + age + " years old");
 }
};
person.greet(); // Output: Hello, I am Alice
person.sayAge(25); // Output: I am 25 years old

//Example 3: Bank account object
const account = {
 balance: 1000,
 deposit(amount) {
 this.balance = this.balance + amount;
 console.log("New balance: " + this.balance);
 },
 withdraw(amount) {
 this.balance = this.balance - amount;
 console.log("New balance: " + this.balance);
 }
};
account.deposit(500); // Output: New balance: 1500
account.withdraw(200); // Output: New balance: 1300

//Example 4: String formatter object
const formatter = {
 toUpper(str) {
 return str.toUpperCase();
 },
 toLower(str) {
 return str.toLowerCase();
 },
 trim(str) {
 return str.trim();
 }
};
console.log(formatter.toUpper("hello")); // Output: HELLO
console.log(formatter.toLower("WORLD")); // Output: world
console.log(formatter.trim(" spaces ")); // Output: spaces

// example 5 counter object

 const counter = {
    count:0,
    increment(){
        this.count++;
        console.log("Count:" + this.count);
    },
    reset(){
        this.count = 0;
        console.log("Counter reset");
    }
 };

 counter.increment(); //Output: Count: 1
 counter.increment(); //Output: Count: 2
 counter.reset(); // output: Counter reset

