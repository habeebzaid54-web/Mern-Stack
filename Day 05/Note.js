// Javascript Day 05 Control flow with loops
//  why use loops
// print hello without loops
console.log("Hello");
console.log("Hello");
console.log("Hello");
// ...97 more times!

//With a loop
for (let i=0; i<100; i++){
    console.log("Hello");
}

// The For Loop
// syntax
//for (initialization; condition:updation){
 // code to execute repetedly
//}

// example 1
for (let i = 1; i<= 5; i++){
    console.log(i);
}

//How it works:
//let i = 1 - Start at 1
//i <= 5 - Continue while i is 5 or less
//i++ - Add 1 to i after each loop

// example 2 print odd numbers from 1 to 15
for (let i = 1; i<=15; i +=2) {
    console.log(i);
}
// output: 1,3,5,7,9,11,13,15
//Explanation: Start at 1 and increase by 2 each time ( i += 2 ), which gives us only odd numbers.

// example 3 
for (let i =2; i<=10; i+2){
    console.log(i);
}
// output: 2,4,6,8,10

//Explanation: Start at 2 (first even number) and increase by 2 each time.

// example 4 multiplication table of 5
for (let i=2; i<=10; i++){
    console.log(`5*${i}=${5*i}`);
}
//output:
// 5*1 = 5
//5*2=10
//5*3=15
//5*4=20

//Explanation: Loop from 1 to 10 and multiply each number by 5.

//example 5
for (let i=10; i>=1; i--);{
    console.log(i);
}
console.log("Blast off!");
// output : 10,9,8,7,6,5,4,3,2,1,Blast off!

//Explanation: Start at 10, decrease by 1 each time ( i-- ), continue while i is 1 or more.

//Infinite Loops (Warning!)
//Common Causes
//Cause 1: Missing Updation
//// error INFINITE LOOP - Don't run this!
for (let i = 1; i <= 5; ) {
 console.log(i);
 // i never changes, so i <= 5 is always true
}

//Cause 2: Wrong Updation Direction
// error INFINITE LOOP
for (let i = 1; i >= 0; i++) {
 console.log(i);
 // i keeps increasing, so i >= 0 is always true
}

//Cause 3: Omitting the Condition

// Error INFINITE LOOP
for (let i = 1; ; i++) {
 console.log(i);
 // No condition means "always true"
}

//Example 1: Fixed Version - Proper Updation
// ✓ CORRECT
for (let i = 1; i <= 5; i++) {
 console.log(i);
}
// Runs 5 times and stops

// example 2 Fixed Version - Correct Direction
// Correct
for (let i=10; i<=0; i--){
    console.log(i);
}

// example 3 How to Detect Infinite Loops
/*If your browser freezes or becomes unresponsive after running a loop, you likely have an infinite loop. Check:
1. Is the counter variable being updated? ( i++ or i-- )
2. Will the condition eventually become false?
3. Is the updation moving toward the stopping condition?*/

// example 4: Infinite Loop with while
//  ERROR INFINITE LOOP
let count = 0;
while(count<5){
    console.log(count);
}

//example 5 :Fixed While Loop
// CORRECT 
let count1 = 0;
while (count1<5){
    console.log(count1);
    count1++; // Now it will stop at 5
}
//Pro Tip: Always double-check your loop conditions and make sure the counter variable is being updated
//correctly!

//Nested for Loops
for (let i = 1; i<=outerLimit; i++){
    for (let j = 1; j<=innerLimit; j++){
        // inner loop code
    }
}

// example 1 : Basic Nested Loop
for (let i = 1; i<=3; i++){
    console.log(`outer loop:${i}`);
    for (let j = 1; j<=3; j++){
        console.log(`inner loop;${j}`);
    }
}

//output:
 //Outer loop: 1
// Inner loop: 1
// Inner loop: 2
// Inner loop: 3
// Outer loop: 2
// Inner loop: 1
// Inner loop: 2
// Inner loop: 3
// Outer loop: 3
// Inner loop: 1
// Inner loop: 2
// Inner loop: 3

//Explanation: For each value of i (1, 2, 3), the inner loop runs completely from 1 to 3

//example 2  Multiplication Table (1 to 5)

for (let i=1; i<=5; i++){
    let row = "";
    for (let j=1; j<=5; j++){
        row += (i*j) + "\t";
    }
    console.log(row);
}
//// Output (formatted as a table):
// 1 2 3 4 5
// 2 4 6 8 10
// 3 6 9 12 15
// 4 8 12 16 20
// 5 10 15 20 25

//Explanation: Outer loop controls rows (1-5), inner loop controls columns (1-5). Each cell is i * j .

//Example 3: Pattern Printing - Right Triangle

for (let i=1; i<=5; i++){
    let pattern = "";
    for (let j=1; j<=5; j++){
        pattern += "*";
    }
}
// Output:
// *
// * *
// * * *
// * * * *
// * * * * *

//Explanation: In row 1, print 1 star. In row 2, print 2 stars. In row i , print i stars.

for(let row = 1; row<=4; row++){
    let line = "";
    for (let col=1; col<=4; col++){
        line +=`(${row})${col}`;
    }
    console.log(line);
}
// Output:
// (1,1) (1,2) (1,3) (1,4)
// (2,1) (2,2) (2,3) (2,4)
// (3,1) (3,2) (3,3) (3,4)
// (4,1) (4,2) (4,3) (4,4)

// Explanation: Creates a grid showing coordinates, useful for understanding 2D arrays or game boards.

// Example 5: Inverted Triangle Pattern
for (let i = 5; i >= 1; i--) {
 let pattern = "";
 for (let j = 1; j <= i; j++) {
 pattern += "* ";
 }
 console.log(pattern);
}
// Output:
// * * * * *
// * * * *
// * * *
// * *
// *

// Explanation: Start with 5 stars, decrease by 1 each row

//The while Loop
//Syntax
//// Initialization (outside the loop)
//let i = 1;
//while (condition) {
 // Code to execute
 // Updation (inside the loop)
// i++;
//}

//Difference from for Loop
//for loop: Best when you know the number of iterations
//while loop: Best when the number of iterations depends on a condition

//Example 1: Count from 1 to 5
let i=1; 
while(i<=5){
    console.log(i);
    i++;
}
// Output: 1, 2, 3, 4, 5

//Explanation: Same result as a for loop, but structured differently.

//Example 2: Sum Numbers Until Target Reached

let sum = 0;
let num = 1;

while(sum<50){
    sum +=num;
    console.log(`Added${num},sum is now ${sum}`);
    num++;
}
console.log(`Final sum: ${sum}`);
// Output:
// Added 1, sum is now 1
// Added 2, sum is now 3
// Added 3, sum is now 6
// ...
// Added 10, sum is now 55
// Final sum: 55

//Explanation: Keep adding numbers until the sum exceeds 50. We don't know beforehand how many numbers
//we'll need to add.

//Example 3: Password Validation (Simplified)
let password = "";
let attempts = 0;
while (password !== "secret123" && attempts < 3) {
 password = prompt("Enter password:");
 attempts++;

 if (password === "secret123") {
 console.log("Access granted!");
 } else if (attempts < 3) {
 console.log(`Wrong password. ${3 - attempts} attempts remaining.`);
 } else {
 console.log("Access denied. Too many attempts.");
 }
}

//Explanation: Loop continues until correct password is entered OR 3 attempts are used
//Example 4: Halving Until Below Threshold

let number = 1000;
while (number > 1) {
 number = number / 2;
 console.log(number);
}
// Output: 500, 250, 125, 62.5, 31.25, 15.625, 7.8125, 3.90625, 1.953125, 0.9765625

//Explanation: Keep dividing by 2 until the number is less than or equal to 1.

let target = 1000;
let power = 1;
let exponent = 0;
while (power <= target) {
 exponent++;
 power = 2 ** exponent;
}
console.log(`2^${exponent} = ${power} is the first power of 2 greater than ${target}`);
// Output: 2^10 = 1024 is the first power of 2 greater than 1000

//Explanation: Keep calculating powers of 2 until we exceed the target value.

//The do...while Loop
//The do...while loop is similar to the while loop, but with one crucial difference: it executes the code block at
//least once before checking the condition.
//Syntax

do{
    // code to execute
    //(runs at least once)
} while (condition);

//Key Difference
//while: Check condition first, then execute (might not execute at all)
//do...while: Execute first, then check condition (always executes at least once)

//example 1  Menu System
let choice;
do {
 console.log("Menu:");
 console.log("1. Play");
 console.log("2. Settings");
 console.log("3. Exit");
 choice = prompt("Enter your choice:");

 if (choice === "1") {
 console.log("Starting game...");
 } else if (choice === "2") {
 console.log("Opening settings...");
 }
} while (choice !== "3");
console.log("Goodbye!");

//Explanation: Menu displays at least once, then keeps showing until user selects "Exit".

//example 2  Dice Roll Until Six
let roll;
let attempts1 = 0;
do {
 roll = Math.floor(Math.random() * 6) + 1; // Random 1-6
 attempts1++;
 console.log(`Roll ${attempts1}: ${roll}`);
} while (roll !== 6);
console.log(`Got a 6 after ${attempts1} attempts!`);
// Output: (varies)
// Roll 1: 3
// Roll 2: 1
// Roll 3: 6
// Got a 6 after 3 attempts!

//Explanation: Roll the dice at least once, keep rolling until we get a 6.
//Example 3: Input Validation - Must Be Positive

let number1;
do{
    number1 = prompt;{"Enter a positive number:"};
    number1 = Number(number1);

 if (number1 <= 0 || isNaN(number1)) {
 console.log("Invalid input. Please enter a positive number.");
 }
} while (number1 <= 0 || isNaN(number1));
console.log(`You entered: ${number1}`);

//Explanation: Keep asking for input until user provides a valid positive number.
//Example 4: Countdown with At Least One Execution

let count3 = 0; // Even though count is 0...
do {
 console.log(`Count3: ${count3}`);
 count3++;
} while (count < 0); // ...condition is false from the start
// Output: Count: 0
// (Executes once despite condition being false)

//Explanation: Demonstrates that do...while runs at least once even if the condition is initially false

//Example 5: ATM Withdrawal
let balance = 1000;
let continueTransaction;
do {
 let amount = Number(prompt(`Balance: $${balance}. Enter withdrawal amount:`));

 if (amount > 0 && amount <= balance) {
 balance -= amount;
 console.log(`Withdrew $${amount}. New balance: $${balance}`);
 } else {
 console.log("Invalid amount.");
 }

 continueTransaction = prompt("Another transaction? (yes/no)");
} while (continueTransaction === "yes" && balance > 0);
console.log(`Final balance: $${balance}`);

//Explanation: Perform at least one transaction, continue while user wants more AND has money.

//Loop Control: break and continue

//The break Statement
//Example 1: Find First Number Divisible by 7

for (let i = 1; i <= 100; i++) {
 if (i % 7 === 0) {
 console.log(`First number divisible by 7: ${i}`);
 break; // Stop searching once found
 }
}
// Output: First number divisible by 7: 7

//Explanation: Once we find the first number divisible by 7, we exit the loop immediately

//Example 2: Search in Array

let fruits = ["apple", "banana", "orange", "grape", "mango"];
let searchFor = "orange";
let found = false;
for (let i = 0; i < fruits.length; i++) {
 if (fruits[i] === searchFor) {
 console.log(`Found ${searchFor} at index ${i}`);
 found = true;
 break; // No need to continue searching
 }
}
if (!found) {
 console.log(`${searchFor} not found`);
}
// Output: Found orange at index 2

//Example 3: Password Attempts Limit
let correctPassword = "secret123";
let maxAttempts = 3;
for (let attempt = 1; attempt <= maxAttempts; attempt++) {
 let password = prompt(`Attempt ${attempt}: Enter password`);

 if (password === correctPassword) {
 console.log("Access granted!");
 break; // Exit loop on successful login
 } else if (attempt === maxAttempts) {
 console.log("Access denied. No more attempts.");
 } else {
 console.log("Wrong password. Try again.");
 }
}

//The continue Statement
//Example 4: Print Numbers, Skip 3
for (let i = 0; i <= 5; i++) {
 if (i === 3) {
 continue; // Skip when i is 3
 }
 console.log(i);
}
// Output: 0, 1, 2, 4, 5 (3 is skipped)

//Explanation: When i is 3, continue skips the console.log() and moves to the next iteration
//Example 5: Print Only Even Numbers Using continue

for (let i = 1; i <= 10; i++) {
 if (i % 2 !== 0) {
 continue; // Skip odd numbers
 }
 console.log(i);
}
// Output: 2, 4, 6, 8, 10

//Explanation: Skip odd numbers by using continue , only print even numbers.

//Example 1: Print All Array Elements
let cities = ["London", "Paris", "Tokyo", "New York", "Sydney"];
for (let i = 0; i < cities.length; i++) {
 console.log(`${i}: ${cities[i]}`);
}
// Output:
// 0: London
// 1: Paris
// 2: Tokyo
// 3: New York
// 4: Sydney

//Explanation: i ranges from 0 to cities.length - 1 , accessing each element by index.

//Example 2: Calculate Sum of Numbers
let scores = [85, 92, 78, 95, 88];
let sum1 = 0;
for (let i = 0; i < scores.length; i++) {
 sum1 += scores[i];
}
let average = sum1 / scores.length;
console.log(`Total: ${sum1}, Average: ${average}`);
// Output: Total: 438, Average: 87.6

//Explanation: Loop through all scores, add them up, then calculate average.

//Example 3: Find Maximum Value
let numbers = [23, 67, 12, 89, 45, 91, 34];
let max = numbers[0]; // Start with first element
for (let i = 1; i < numbers.length; i++) {
 if (numbers[i] > max) {
 max = numbers[i];
 }
}
console.log(`Maximum value: ${max}`);
// Output: Maximum value: 91

//Explanation: Compare each element with the current maximum, update if larger.

//Example 4: Reverse Print an Array
let colors = ["red", "green", "blue", "yellow"];
console.log("Original order:");
for (let i = 0; i < colors.length; i++) {
 console.log(colors[i]);
}
console.log("\nReverse order:");
for (let i = colors.length - 1; i >= 0; i--) {
 console.log(colors[i]);
}
// Output:
// Original order: red, green, blue, yellow
// Reverse order: yellow, blue, green, red

//Explanation: Start from last index ( length - 1 ) and decrease to 0.

//Example 5: Filter Array (Create New Array with Conditions)
let ages = [12, 25, 17, 30, 15, 40, 19];
let adults = [];
for (let i = 0; i < ages.length; i++) {
 if (ages[i] >= 18) {
 adults.push(ages[i]);
 }
}
console.log("Adults:", adults);
// Output: Adults: [25, 30, 40, 19]

//Explanation: Create a new array containing only ages 18 and above.

//Nested Arrays (2D Arrays)
//Example 6: Iterate Through 2D Array

let teams = [
 ["Alice", "Bob"],
 ["Charlie", "David"],
 ["Eve", "Frank"]
];
for (let i = 0; i < teams.length; i++) {
 console.log(`Team ${i + 1}:`);
 for (let j = 0; j < teams[i].length; j++) {
 console.log(` - ${teams[i][j]}`);
 }
}
// Output:
// Team 1:
// - Alice
// - Bob
// Team 2:
// - Charlie
// - David
// Team 3:
// - Eve
// - Frank
//Explanation: Outer loop iterates through teams, inner loop iterates through members

//Example 7: 2D Array - Student Grades
let grades = [
 [85, 90, 78], // Student 1's scores
 [92, 88, 95], // Student 2's scores
 [76, 82, 80] // Student 3's scores
];
for (let student = 0; student < grades.length; student++) {
 let sum = 0;
 for (let test = 0; test < grades[student].length; test++) {
 sum += grades[student][test];
 }
 let average = sum / grades[student].length;
 console.log(`Student ${student + 1} average: ${average.toFixed(2)}`);
}
// Output:
// Student 1 average: 84.33
// Student 2 average: 91.67
// Student 3 average: 79.33
//Explanation: Calculate each student's average across all tests.

//Example 8: Matrix Addition
let matrix1 = [[1, 2], [3, 4]];
let matrix2 = [[5, 6], [7, 8]];
let result = [];
for (let i = 0; i < matrix1.length; i++) {
 result[i] = [];
 for (let j = 0; j < matrix1[i].length; j++) {
 result[i][j] = matrix1[i][j] + matrix2[i][j];
 }
}
console.log(result);
// Output: [[6, 8], [10, 12]]

//Explanation: Add corresponding elements from two matrices.

//The for...of Loop
//Syntax
for (let element of collection) {
 // Use element directly
}

//Example 1: Iterate Through Array
let colors1 = ["Red", "Blue", "Green", "Yellow"];
for (let color of colors1) {
 console.log(color);
}
// Output: Red, Blue, Green, Yellow

// example 2:Sum Array Elements

let prices = [19.99, 29.99, 49.99, 9.99];
let total = 0;
for (let price of prices) {
 total += price;
}
console.log(`Total: $${total.toFixed(2)}`);
// Output: Total: $109.96

//Explanation: Access each price directly and add to total.

//Example 3: Iterate Through String
let word = "JavaScript";
for (let char of word) {
 console.log(char);
}
// Output: J, a, v, a, S, c, r, i, p, t (each on new line)

//Explanation: for...of works with strings too! Each character is accessed one by one.

//Example 4: Count Vowels in String
let sentence = "Hello World";
let vowels = "aeiouAEIOU";
let count2 = 0;
for (let char of sentence) {
 if (vowels.includes(char)) {
 count2++;
 }
}
console.log(`Number of vowels: ${count2}`);
// Output: Number of vowels: 3

//Explanation: Check each character to see if it's a vowel.

//Example 5: Nested for...of with 2D Array
let departments = [
 ["Alice", "Bob", "Charlie"],
 ["David", "Eve"],
 ["Frank", "Grace", "Henry", "Ivy"]
];
for (let department of departments) {
 for (let employee of department) {
 console.log(employee);
 }
}
// Output: Alice, Bob, Charlie, David, Eve, Frank, Grace, Henry, Ivy

//Explanation: Nested for...of loops flatten the 2D array structure naturally.

//Practical Application: Guessing Game


//Example 1: Favorite Movie Guessing Game
let favoriteMovie = "Inception";
let guess = "";
while (guess !== favoriteMovie && guess !== "quit") {
 guess = prompt("Guess my favorite movie (or type 'quit' to give up):");

 if (guess === favoriteMovie) {
 console.log(" Correct! You guessed it!");
 } else if (guess === "quit") {
 console.log(`You gave up. It was ${favoriteMovie}.`);
 } else {
 console.log(" Wrong! Try again.");
 }
}

//Example 2: Number Guessing Game with Hints
let secretNumber = Math.floor(Math.random() * 100) + 1; // Random 1-100
let guess2 = 0;
let attempts2 = 0;
while (guess2 !== secretNumber) {
 guess2 = Number(prompt("Guess a number between 1 and 100:"));
 attempts2++;

 if (guess2 === secretNumber) {
 console.log(` Correct! You guessed it in ${attempts} attempts!`);
 } else if (guess2 < secretNumber) {
 console.log(" Too low! Try higher.");
 } else {
 console.log(" Too high! Try lower.");
 }
}

//Example 3: Word Scramble Game
let words = ["javascript", "programming", "computer", "developer"];
let word1 = words[Math.floor(Math.random() * words.length)];
let scrambled = word1.split('').sort(() => Math.random() - 0.5).join('');
console.log(`Unscramble this word: ${scrambled}`);
let guess3 = "";
while (guess3 !== word1) {
 guess3 = prompt("Your answer:").toLowerCase();

 if (guess3 === word1) {
 console.log(" Correct!");
 } else {
 console.log(" Try again!");
 }
}

//Example 4: Rock Paper Scissors (Best of 3)
let playerWins = 0;
let computerWins = 0;
let choices = ["rock", "paper", "scissors"];
while (playerWins < 2 && computerWins < 2) {
 let playerChoice = prompt("Choose: rock, paper, or scissors").toLowerCase();
 let computerChoice = choices[Math.floor(Math.random() * 3)];

 console.log(`You: ${playerChoice}, Computer: ${computerChoice}`);

 if (playerChoice === computerChoice) {
 console.log("It's a tie!");
 } else if (
 (playerChoice === "rock" && computerChoice === "scissors") ||
 (playerChoice === "paper" && computerChoice === "rock") ||
 (playerChoice === "scissors" && computerChoice === "paper")
 ) {
 playerWins++;
 console.log(`You win this round! Score: You ${playerWins} - ${computerWins} Computer`);
 } else {
 computerWins++;
 console.log(`Computer wins this round! Score: You ${playerWins} - ${computerWins} Computer`);
 }
}
if (playerWins > computerWins) {
 console.log(" You won the game!");
} else {
 console.log(" Computer won the game!");
}

//example 5 simple quiz Game
let questions = [
    { q: "What is 5 + 3?", a: "8" },
 { q: "Capital of France?", a: "paris" },
 { q: "How many days in a week?", a: "7" }
];
let score = 0;
for (let item of questions) {
 let answer = prompt(item.q).toLowerCase();

 if (answer === item.a.toLowerCase()) {
 console.log(" Correct!");
 score++;
 } else {
 console.log(` Wrong! The answer was ${item.a}`);
 }
}
console.log(`Final Score: ${score}/${questions.length}`);





