// Day 07 
//Assignment 
// section 1 intro to functions
// question 1 reate a function calledprintPattern that prints the following pattern:
function printpattern(rows) {
    for (let i=1; i<=rows ;i++){
    let line = "";
    for (let j = 1; j <= i; j++){
    line += "*";
    }
    console.log(line);
}
}

printpattern(4);

// question 2  Create a function called studentInfo that prints:

function studentinfo(){
    console.log("Name: John Doe");
    console.log("Age: 20");
    console.log("Course: JavaScript")
}

studentinfo();

// section 2 functions with Arguments
// question 1  Create a function called multiplyThree that accepts three numbers as arguments and prints their product.

function MultiplyThree(a,b,c){
    let multiply = (a * b * c)
    console.log(multiply)
};

MultiplyThree(2,3,4);
MultiplyThree(5,5,2);

// question 2  Create a function called isEligibleToVote that accepts a person's name and age, then prints whether they are eligible to vote (age 18 or above).

function isEligibleToVote(name,age){
  if(age>=18){
    console.log(name + " is eligible to vote");
  } else {
    console.log(name + " is not eligible to vote");
  }
  }

  isEligibleToVote("Alice", 20);
  isEligibleToVote("Bob", 16);

  // section 3 the return keyword
  //  question 1 Create a function called findLargest that accepts two numbers and returns the larger one. Then store theresult in a variable and print it
  function findLargest(a,b){
    let max = (a,b)
    console.log(max);
  }

  findLargest(10,25);

  // question 2  Create a function called calculateDiscount that accepts an original price and discount percentage, then returns the final price after discount.
  function calculateDiscount(originalprice, discountpercentage ){
    let discountamount = (originalprice * discountpercentage)/100
    let finalprice = originalprice - discountamount
    return(finalprice)
  }
    let finalprice = calculateDiscount(100,20);
    console.log(finalprice);
    
    let saleprice = calculateDiscount(500,10);
   console.log(saleprice);

   // section 4 Understanding Scope
   // question 1 Predict the output of the following code and explain why
   let x = 10;

   function test(){
    let x = 20;
    console.log(x)
   }

   test();
   console.log(x);

   // answer: The output will be 20 and 10. Inside the function test, a new variable x is declared with a value of 20, which shadows the outer variable x. Therefore, when console.log(x) is called inside the function, it prints 20. Outside the function, the original x with a value of 10 remains unchanged, so console.log(x) prints 10.
    
  // question 2  Fix the error in the following code
  //function calculate(){
  //  let result = 100;
  //}

  //calculate();
  //console.log(result); // Error: result is not defined
// answer: The error occurs because the variable result is declared with let inside the function calculate, making it local to that function. To fix the error, we can declare result outside the function so that it is in the global scope.

// corrected code:
let result;
function calculate(){
  result = 100;
}   
calculate();
console.log(result); // Output: 100

//section 5 Lexical Scope
function outer(){
    let message = "Hello";
    function inner(){
        console.log(message);
    }
    inner();
}
outer(); // Output: Hello

// question 2  Predict the output and explain:
/*function parent(){
    let a = 10;

    function child(){
        let b = 20;
        console.log(a + b);
    }                           

  child();
  console.log(b);
}
     
parent(); */

// answer: The output will be 30 followed by an error. When the function child is called, it has access to the variable a from its parent function parent due to lexical scoping, so it prints 10 + 20 = 30. However, when console.log(b) is called in the parent function, it results in an error because b is not defined in the scope of parent; it is only defined within the child function.

// corrected code to avoid error:   
function parent(){
    let a = 10; 
    function child(){
        let b = 20;
        console.log(a + b);
    }           
    child();
    //console.log(b); // This line is commented out to avoid the error
}

parent();

//section 6 : Function Expressions
// question 1 Convert the following function declaration into a function expression stored in a variable.

//function divide(a,b){
   // return a / b;
//}
// converted to function expression
let divide = function(a,b){
    return a / b;
}
console.log(divide(10,2)); // Output: 5

// question 2  Create a function expression called celsiusToFahrenheit that converts Celsius to Fahrenheit using the(celsius * 9/5) + 32 . Then use it to convert 25°C to Fahrenheit
 
let celsiusToFahrenheit = function(celsius){
    return (celsius * 9/5) + 32;
}
// Using the function to convert 25°C to Fahrenheit
let result1 = celsiusToFahrenheit(25);
console.log(result1); // Output: 77

// section 7 : Higher-Order Functions
// question 1  Create a higher-order function called executeOperation that accepts two numbers and a function, thenreturns the result of calling that function with the two numbers

function executeOperation(num1,num2,operation){
    return operation (num1,num2);
}
// Example operation functions
  const add = (a,b) => a + b;
  const multiply = (a,b) => a * b;  

  console.log(executeOperation(5,3,add)); // Output: 8
  console.log(executeOperation(5,3,multiply)); // Output: 15 
  
  // question 2  Create a higher-order function called repeat that accepts a function and a number n, then calls that functionn times.

  function repeat(func,n){
    for(let i=0; i<n; i++){
        func();
    }       
}
// Example function to be repeated
function sayHello(){
    console.log("Hello!");
}
repeat(sayHello,4); // Output: Hello! (4 times)

  
// section 8 Methods
// question 1  Create an object called student with the following properties and methods:
 let student = {
    name: "Alice",
    marks: [85,90,78,92],
    getAverage(){
        let total = 0;
        for(let mark of this.marks){
            total += mark;
        }
        return total / this.marks.length;
    }
};
console.log(student.getAverage()); // Output: 86.25
 
// question 2 Create an object called rectangle with the following:

  let rectangle = {
    length: 10,
    width: 5,
  };
    rectangle.getArea = function(){
        return this.length * this.width;        
    };

    rectangle.getPerimeter = function(){
        return 2 * (this.length + this.width);
    };  
    console.log(rectangle.getArea()); // Output: 50
    console.log(rectangle.getPerimeter()); // Output: 30

    


    