// Day 5.1 Nested Loops With Arrays

// Nested for Loops 
// example 1
for (let i=1; i <=3; i++){
    for (let j=1; j<=3; j++){
        console.log(`i=${i},j=${j}`);
    }
}
// Output:
// i=1, j=1
// i=1, j=2
// i=1, j=3
// i=2, j=1
// i=2, j=2
// i=2, j=3
// i=3, j=1
// i=3, j=2
// i=3, j=3

//example 2 Multiplication table

for(let i=1; i<=5; i++){
    for (let j=1; j<=5;j++){
        console.log(`${i}*${j}=${i*j}`);
    }
}

// example 3 Star pattern - Right Triangle
for (let i=1; i<=5; i++){
    let row = "";
    for (let j=1; j<=i; j++){
        row += "* ";
    }
}
// Output:
// *
// * *
// * * *
// * * * *
// * * * * *

//example 4 Number grid
for (let row=1; row<=4; row++){
    let line ="";
    for (let col=1;col<=4;col++){
        line += col + " ";
    }
    console.log(line);
}
// Output:
// 1 2 3 4
// 1 2 3 4
// 1 2 3 4
// 1 2 3 4

// example 5 Square Pattern
let size = 5;
for (let i=1; i<=size; i++){
    let row ="";
    for (let j=1; j<=size; j++){
      row +="# ";
    }
    console.log(row);
}
// Output:
// # # # # #
// # # # # #
// # # # # #
// # # # # #
// # # # # #

// For Loops With Nested Arrays
// example 1 Simple 2D Array
let matrix = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
];

for (let i=0; i<matrix.length;i++){
    for (let j=0; j<matrix[i].length; j++){
        console.log(matrix[i][j]);
    }
}
// Output: 1, 2, 3, 4, 5, 6, 7, 8, 9

// example 2 Teams and Players

let teams = [
    ["Alice","Bob"],
    ["Charlie","David"],
    ["Eve","Frank"]
];

for (let i=0; i<teams.length; i++){
    console.log(`Teams${i + 1}:`);
    for (let j=0; j<teams[i].length; j++){
        console.log(` -${teams[i][j]}`);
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

// example 3 Student grades

let grades = [
     [85,90,78],
     [92,88,95],
     [76,82,80]
];

for (let i=0; i<grades.length; i++){
    let sum = 0;
    for (let j=0; j<[i].length; j++){
        sum += grades[i][j];
    }
    let average =  sum/ grades;
    console.log(`Student ${i + 1} average: ${average.toFixed(2)}`);
}
// Output:
// Student 1 average: 84.33
// Student 2 average: 91.67
// Student 3 average: 79.33

//example  4 Sum All Elements in 2D Array

let numbers = [
      [1,2,3],
      [4,5,6],
      [7,8,9]
];

let total = 0;
for (let i=0; i<numbers.length; i++){
    for (let j=0; j<numbers[i].length; j++){
        total += numbers[i][j];
    }
    console.log(`Total sum: ${total}`);
}
// Output: Total sum: 45

let data = [
     [10,20,30],
     [40,50,60],
     [70,80,90]
];

let searchFor = 50;
let found = false;

for (let i=0; i<data.length; i++){
    for (let j=0; j<data[i].length; j++){
        if (data[i][j]===searchFor){
            console.log(`Found${searchFor} at [${i}][${j}]`);
            found = true;
            break;
        }
    }
    if (found)break;
}
// Output: Found 50 at [1][1]

// Nested For...of Loops
// example 1 Basic Nested for...of

let groups = [
       ["A","B","C"],
       ["D","E"],
       ["f","G","H","I"]
];

for (let group of groups){
    for (let item of group){
        console.log(item);
    }
}
// Output: A, B, C, D, E, F, G, H, I

// example 2 Departments and Employess

let company = [
       ["Alice","Bob","Charlie"],
       ["David","Eve"],
       ["Frank","Grace"]
];

for (let department of company){
    for (let employee of department){
        console.log(employee);
    }
}
// Output: Alice, Bob, Charlie, David, Eve, Frank, Grace

//Example 3: Count Total Items

let inventory = [
   [10,20,15],
   [5,8],
   [30,12,25,18]
];

let totalitems = 0;
for (let shelf of inventory){
    for (let count of shelf){
        totalitems += count;
    }
}
console.log(`Total items: ${totalitems}`);
// Output: Total items: 143

//Example 4: Flatten Nested Array

let nested = [
      [1,2,3],
      [4,5],
      [6,7,8,9]
];

let flat = [];
for (let subArray of nested){
    for (let element of subArray){
        flat.push(element);
    }
}
console.log(flat);
// Output: [1, 2, 3, 4, 5, 6, 7, 8, 9]

//Example 5: Words in Sentences
let paragraphs = [
      ["Hello", "World"],
      ["JavaScript", "is", "awesome"],
      ["Loops", "are", "Powerful"]
];

for (let sentence of paragraphs){
    let line = "";
    for (let word of sentence){
        line += word + " ";
    }
    console.log(line.trim())
}
// Output:
// Hello world
// JavaScript is awesome
// Loops are powerful

//for...of Loops with Nested Arrays
//Example 1: Print All Values
let matrix1 = [
        [1,2,3],
        [4,5,6],
        [7,8,9]
];

for (let row of matrix1){
    for (let value of matrix){
        console.log(value);
    }
}
// Output: 1, 2, 3, 4, 5, 6, 7, 8, 9

//Example 2: Shopping Lists

let shoppingLists = [
       ["milk","bread","eggs"],
       ["apple","banana"],
       ["chicken","rice","salad"]
];

let listNumber = 1;
for (let list of shoppingLists){
    console.log(`List ${listNumber}:`);
    for (let item of list){
        console.log(`  -${item}`);
    }
    listNumber++;
}
// Output:
// List 1:
// - milk
// - bread
// - eggs
// List 2:
// - apple
// - banana
// List 3:
// - chicken
// - rice
// - beans
// - salad

//Example 3: Temperature Data
let weeklyTemps = [
    [72,75,78],
    [68,70,73,76],
    [80,82]
];

for (let week of weeklyTemps){
    let sum = 0;
    for (let temp of week){
        for (let temp of week){
            sum += temp;
        }
        let avg = sum/week.length;
        console.log(`Average: ${avg.toFixed(1)}°F`);
    }
}
// Output:
// Average: 75.0°F
// Average: 71.8°F
// Average: 81.0°F

//Example 4: Find Maximum in 2D Array
let scores = [
    [78,92,85],
    [88,95,79],
    [90,87,93]
];

let max = scores[0][0];
for (let row of scores){
    for (let score of row){
        if (score > max){
            max =  score;
        }
    }
}
console.log(`Highest score: ${max}`);
// Output: Highest score: 95


//Example 5: Courses and Topics
let courses = [
    ["HTML","CSS","JavaScript"],
    ["Python","Django"],
    ["React","Node.js","MangoDB","Express"]
];
  console.log("Available Courses:");
  for (let course of courses){
    let topics = "";
    for (let topic of courses){
        topics += topic + ", ";
    }
    console.log(topics.slice(0,-2))
  }
// Output:
// Available Courses:
// HTML, CSS, JavaScript
// Python, Django
// React, Node.js, MongoDB, Express


//Comparison: for vs for...of with Nested Arrays
//Using for Loop (with indices)
let data1 = [
    [10,20],
    [30,40,50]
];

for (let i=0; i<data1.length; i++){
    for (let j=0; j<data1[i].length; j++){
        console.log(`data1[${i}][${j}] = ${data1[i][j]}`);
    }
}
// Output:
// data[0][0] = 10
// data[0][1] = 20
// data[1][0] = 30
// data[1][1] = 40
// data[1][2] = 50

//Using for...of Loop (without indices)

let data2 = [
[10,20],
[30,40,50]
];

for (let row of data2){
    for (let value of row){
        console.log(value);
    }
}
// Output: 10, 20, 30, 40, 50

//Practical Examples
//Example 1: Tic-Tac-Toe Board

let board = [
 ["X", "O", "X"],
 ["O", "X", "O"],
 ["X", "O", "X"]
];

for (let row of board){
    let line = "";
    for (let cell of row){
        line += cell + " ";
    }
    console.log(line);
}
// Output:
// X O X
// O X O
// X O X

//Example 2: Class Roster by Grade

let students = [
    ["Alice","Bob","Charlie"],
    ["David","Eve"],
    ["Frank","Grace","Henry","Ivy"]
];

let grade = 10;
for (let classroom of students){
    console.log(`grade ${grade}:`);
    for (let student of classroom){
        console.log(` ${student}`);
    }
    grade++;
}

//Example 3: RGB Color Values
let colors = [
    [255,0,0],
    [0,255,0],
    [0,0,255]
];

let colorNames = ["Red","Green","Blue"];
let index = 0;

for (let rgb of colors){
    let values = "";
    for (let value of rgb){
        values += value + ", ";
    }
     console.log(`${colorNames[index]}:rgb(${values.slice(0,-2)})`)
     index++
} 
// Output:
// Red: rgb(255, 0, 0)
// Green: rgb(0, 255, 0)
// Blue: rgb(0, 0, 255

//Example 4: Monthly Sales Data
let quarterlySales = [
 [15000, 18000, 21000], // Q1
 [19000, 22000, 25000], // Q2
 [23000, 26000, 28000] // Q3
];
let quarter = 1;
for (let months of quarterlySales) {
 let total = 0;
 for (let sales of months) {
 total += sales;
 }
 console.log(`Q${quarter} Total: $${total}`);
 quarter++;
}
// Output:
// Q1 Total: $54000
// Q2 Total: $66000
// Q3 Total: $77000

//Example 5: Seating Arrangement
let cinema = [
    ["A1","A2","A3"],
    ["B1","B2","B3","B4"],
    ["C1","C2"]
];

console.log("Seating Chart:");
for (let row of cinema){
    let seats = "";
    for (let seat of row){
        seats += `[${seat}]`;
    }
    console.log(seats);
}
// Output:
// Seating Chart:
// [A1] [A2] [A3]
// [B1] [B2] [B3] [B4]
// [C1] [C2]

