// Part A: for Loop Basics
// Problem 1 : print Numbers 
for (let i=1; i <= 10; i++){
    console.log("i");
}

// Problem 2 : Print the Even numbers
for (let i=2; i <= 20; i += 2){
    console.log(i);
}

// problem 3 : Countdown 
for (let i=10; i>=1; i--){
    console.log(i);
}
console.log("Blasts off!")

// problem 4: Multiplication table 
for (let i=1; i<=10; i++){
    console.log(`7*${i}=${7*i}`);
}

// problem 5: Sum of First N Numbers 
let sum = 0;
for (let i=1; i<=20; i++){
 sum +=i;
}
console.log("sum:", sum);

// Part B: Nested Loops 
//Problem 6: Number grid 

for(let row=1; row<=4; row++){
    let line="";

  for (let col=1; col<=4; col++){
    line += col + " ";
}
 console.log(line);

}

// problem 7 right triangle pattern

for (let row=1; row>=5; row++){
    let stars = "";

    for(let col=1; col<=row; col++){
        stars +="* ";
    }
    console.log(stars);
}


// Part c while and do
//problem 8 : while loop
let i = 1 // initialisation outside
while(i<=5){
    console.log(i);
     i++; // updation inside
}

// problem 9 : while loop sum untill target 
let sum1 = 0;
let number = 1 ;
let count = 0;

while (sum<50) {
    sum += number;
    number++;
    count++
}
console.log("Final sum:", sum);
console.log("Numbers added:", count);

// Part D: break and continue
//problem 11
for(let i=1; i<=100; i++ ){
    if(i % 3 === 0 && i % 5 === 0){
        console.log("First number divisible by both 3 and 5:", i);
        break; // stop searching once found
    }
}

// problem 12 using continue

for (let i=1; i<=10; i++){
    if (i  === 3 || i ===6 || i === 9 ) {
        continue; //skip 3,6,9
    }
    console.log(i);
}


// part E:  iterating over arrays
// problem 13 : print array elements 


let cities = ["Mumbai","Delhi","Bangalore","Chennai","Kolkata"];
for (let i=0; i<cities.length; i++ ){
    console.log(`${i}: ${cities[i]}`);
}

// problem 14: sum of arrays
let numbers = [10,20,30,40];
let sum2=0;
for(let i=0; i<numbers.length; i++){
    sum += numbers[i];
}
console.log("sum:", sum);

// problem 15 : find maximum in array
let scores = [78,92,85,99,88,76];
let max = scores[0];
for (let i=1; i<numbers.length; i++){
     if(scores[i]>max){
        max=scores[i];
     }
}

console.log(`maximum score: ${max}`);

// problem 16: nested array iteration 
let teams = [
    ["Alice", "Bob"],
    ["Charlie", "David"],
    ["Eve", "Frank"]
];

for (let i=0; i<teams.length;i++){
    for(let j=0;j<teams[i].length;j++){
        console.log(teams[i][j]);
    }
}

// problem 17: basic for...of

let fruits = ["Apple","Banana","Orange","Mango"];
for (let fruit of fruits){
    console.log(fruit);
}

// problem 18 for of with string
let word = "LOOP";
for( let char of word){
    console.log(char);
}


// problem 19 count vowels with for

let sentence = "JavaScript is awesome"; 
let vowels = "aeiouAEIOU";
let count1 = 0;

for (let char of sentence){
    if(vowels.includes(char)){
        count++;
    }
}
console.log(`Number of vowels:${count}`);

//Part G : Challenge problems
//problem 21
let original = [10,20,30,40,50];
 let reversed= [];
 for (let i=original.length -1; i>=0; i--){
    reversed.push(original[i]);
 }
 console.log("reversed Array:", reversed);




