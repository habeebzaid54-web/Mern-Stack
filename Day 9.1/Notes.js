// Day 9.2 Advanced Array Methods & ES6 Features

//1. The reduce Method
// syntax 
// let result = array.reduce((accumulator,currentElement) => {
    // return updated accumulator
    //}
//example 1 Sum of all numbers
{
 let numbers = [1,2,3,4,5];
 let sum = numbers.reduce((total,num) => {
    return  total + num;
 },0);
  console.log(sum); //15
// Step-by-step execution:
// total = 0, num = 1 → return 0 + 1 = 1
// total = 1, num = 2 → return 1 + 2 = 3
// total = 3, num = 3 → return 3 + 3 = 6
// total = 6, num = 4 → return 6 + 4 = 10
// total = 10, num = 5 → return 10 + 5 = 15
}

// example 2 Product of all numbers
{
let numbers = [2,3,4,5];
let product = numbers.reduce((result,num) => result * num,1);
console.log(product); // 120 (2 * 3 * 4 * 5)
}
// // example 3 Calculate total price
{
  let cart = [
    { item : "Shirt" , Price : 500},
    { item : "Shoes", Price : 1200},
    { item : "Hat", Price : 300}
  ];
let total = cart.reduce((sum,product) => sum + product.Price,0);
console.log(total); // 2000
}

// example 4  Count occurrences
{
let fruits = ["apple","banana","apple","mango","apple","banana"];
let count = fruits.reduce((counter,fruit) => {
    counter[fruit] = (counter[fruit] || 0) + 1 ;
    return counter ;
},{});
console.log(count);
// { apple: 3, banana: 2, mango: 1 }
}

// Example 5: Flatten nested arrays
let nested = [[1, 2], [3, 4], [5, 6]];
let flat = nested.reduce((acc, arr) => acc.concat(arr), []);
console.log(flat); // [1, 2, 3, 4, 5, 6]

//Example 6: Find longest word
let words = ["hi","hello","hey","goodbye"];
let longest = words.reduce((longest, word) => {
    return word.length > longest.length ? word : longest;
},"");
console.log(longest); //"goodbye"

//Example 7: Group by category
let items = [
 { name: "Apple", type: "fruit" },
 { name: "Carrot", type: "vegetable" },
 { name: "Banana", type: "fruit" },
 { name: "Potato", type: "vegetable" }
];
let grouped = items.reduce((result, item) => {
 if (!result[item.type]) {
 result[item.type] = [];
 }
 result[item.type].push(item.name);
 return result;
}, {});
console.log(grouped);
// { fruit: ["Apple", "Banana"], vegetable: ["Carrot", "Potato"] }

//Example 8: Calculate average
let scores = [85, 90, 78, 92, 88];
let sum = scores.reduce((total, score) => total + score, 0);
let average = sum / scores.length;
console.log(average); // 86.6

//2. Finding Maximum in Array
//Using reduce to find maximum
//example 1: Find maximum number
let numbers = [45, 78, 23, 89, 34, 12];
let max = numbers.reduce((maximum, num) => {
 return num > maximum ? num : maximum;
});
console.log(max); // 89

//Example 2: Find maximum with initial value
{
let numbers = [45, 78, 23, 89, 34];
let max = numbers.reduce((maximum, num) => {
 return num > maximum ? num : maximum;
}, numbers[0]);
console.log(max); // 89
}

// Example 3: Find minimum number
{
let numbers = [45, 78, 23, 89, 34, 12];
let min = numbers.reduce((minimum, num) => {
 return num < minimum ? num : minimum;
});
console.log(min); // 12
}

// Example 4: Find highest price
let products = [
 { name: "Laptop", price: 50000 },
 { name: "Mouse", price: 500 },
 { name: "Monitor", price: 15000 }
];
let maxPrice = products.reduce((max, product) => {
 return product.price > max ? product.price : max;
}, 0);
console.log(maxPrice); // 50000

//Example 5: Find student with highest marks
let students = [
 { name: "Rahul", marks: 85 },
 { name: "Priya", marks: 92 },
 { name: "Arjun", marks: 78 }
];
let topper = students.reduce((highest, student) => {
 return student.marks > highest.marks ? student : highest;
});
console.log(topper); // { name: "Priya", marks: 92 }

//3. Default Parameters
//Syntax
//function functionName(param1 = defaultValue1, param2 = defaultValue2) {
 // function body
//}

//Example 1: Simple greeting
function greet(name = "Guest") {
 console.log(`Hello, ${name}!`);
}
greet("Alice"); // Hello, Alice!
greet(); // Hello, Guest!

//Example 2: Calculate with tax
function calculateTotal(price, taxRate = 0.18) {
 return price + (price * taxRate);
}
console.log(calculateTotal(1000)); // 1180 (uses 18% tax)
console.log(calculateTotal(1000, 0.10)); // 1100 (uses 10% tax)

//Example 3: Multiple defaults
function createUser(name, age = 18, country = "India") {
 return { name, age, country };
}
console.log(createUser("Raj"));
// { name: "Raj", age: 18, country: "India" }

console.log(createUser("Priya", 25));
// { name: "Priya", age: 25, country: "India" }

console.log(createUser("Tom", 30, "USA"));
// { name: "Tom", age: 30, country: "USA" }


//Example 4: Power function
function power(base, exponent = 2) {
 return base ** exponent;
}
console.log(power(5)); // 25 (5^2)
console.log(power(5, 3)); // 125 (5^3)
console.log(power(2, 4)); // 16 (2^4)

//Example 5: Calculate discount
function applyDiscount(price, discount = 10) {
 return price - (price * discount / 100);
}
console.log(applyDiscount(1000)); // 900 (10% off)
console.log(applyDiscount(1000, 20)); // 800 (20% off)

//Example 6: Array slice with defaults
{
function getElements(arr, start = 0, end = arr.length) {
 return arr.slice(start, end);
}
let numbers = [1, 2, 3, 4, 5];
console.log(getElements(numbers)); // [1, 2, 3, 4, 5]
console.log(getElements(numbers, 2)); // [3, 4, 5]
console.log(getElements(numbers, 1, 3)); // [2, 3]
}

//Example 7: Using expressions as defaults
function multiply(a, b = a * 2) {
 return a * b;
}
console.log(multiply(5)); // 50 (5 * 10)
console.log(multiply(5, 3)); // 15 (5 * 3)

//4. Spread Operator ( ... )
//General Syntax
//...iterableObject

//5. Spread with Array Literals
//Example 1: Copy an array
let original = [1,2,3,4];
let copy = [...original];
console.log(copy); // [1, 2, 3, 4]

// Proof they're different arrays
copy.push(5);
console.log(original); //[1, 2, 3, 4] (unchanged)
console.log(copy); //[1, 2, 3, 4, 5]

//  Example 2: Merge two arrays
let arr1 = [1,2,3];
let arr2 = [4,5,6];
let merged = [...arr1, ...arr2];
console.log(merged); // [1, 2, 3, 4, 5, 6]

//Example 4: Combine multiple arrays

let fruits = ["apple","banana"];
let vegetables = ["carrot","potato"];
let dairy = ["milk","cheese"];
let groceries = [...fruits, ...vegetables, ...dairy];
console.log(groceries);
//["apple", "banana", "carrot", "potato", "milk", "cheese"]

//Example 5: Spread string into array

let word = "HELLO";
let letters = [...word];
console.log(letters); // ["H", "E", "L", "L", "O"]

//Example 6: Insert in middle
let start = [1,2];
let end = [5,6];
let middle = [3,4];
let complete = [...start, ...middle, ...end];
console.log(complete); //[1, 2, 3, 4, 5, 6]

//Example 7: Pass array elements as function arguments
{
function sum(a, b, c) {
 return a + b + c;
}
let numbers = [1, 2, 3];
console.log(sum(...numbers)); // 6 (same as sum(1, 2, 3))
}

//Example 8: Find max in array
{
let numbers = [45, 78, 23, 89, 34];
let max = Math.max(...numbers);
console.log(max); // 89
}

//6. Spread with Object Literals
//Example 1: Copy an object
{
let original = { name : "John", age : 25};
let copy = {...original};
console.log(copy); // { name: "John", age: 25 }

//Proof they're different objects
copy.age = 30;
console.log(original); // { name: "John", age: 25 } (unchanged)
console.log(copy); // { name: "John", age: 30 }
}

// Example 2: Add new properties
let user = { name: "Alice", age: 22 };
let updatedUser = { ...user, city: "Mumbai" };
console.log(updatedUser);
// { name: "Alice", age: 22, city: "Mumbai" }

//Example 3: Override properties
{
let user = {
 name: "Tony Stark",
 email: "tony@stark.com",
 age: 45
};
let updatedUser = {
 ...user,
 email: "ironman@stark.com", // Override
 city: "New York" // Add new
};
console.log(updatedUser);
// { name: "Tony Stark", email: "ironman@stark.com", age: 45, city: "New York" }
}

//Example 4: Merge multiple objects
{
let personal = {name : "Rahul", ae: 25};
let contact = { email : "rahul@email.com", phone: "9876543210"};
let address = {city : "Delhi", country: "India"};

let complete = {...personal, ...contact, ...address};
console.log(complete);
// { name: "Rahul", age:25, email: "rahul@email.com", phone: "9876543210", city: "Delhi", country: "India" }
}

// Example 5: Update nested object (shallow copy issue)
{
let user = {
    name : "John",
    address : { city : "Mumbai", pin: 400001}
};
let updated = { ...user, name : "Jonny"};
console.log(updated);
//{ name: "Johnny", address: { city: "Mumbai", pin: 400001 } }

//Note: address is still referenced, not copied deeply
}

//Example 6: Add computed properties
let product = { name : "Laptop", price : 50000};
let withTax = {
    ...product,
    tax : product.price * 0.18,
    total : product.price * 1.18
};

console.log(withTax);
// { name: "Laptop", price: 50000, tax: 9000, total: 59000 }

//7. Rest Operator ( ... )
//Syntax
function functionName(...restParams) {
 // restParams is an array containing all arguments
}

// example 1 Collect all arguments
{
function sum(...numbers) {
 return numbers.reduce((total, num) => total + num, 0);
}
console.log(sum(1, 2, 3)); // 6
console.log(sum(5, 10, 15, 20)); // 50
console.log(sum(100, 200, 300, 400)); // 1000
}
//Example 2: First and rest

function announce(winner,...others){
    console.log(`Winner: ${winner}`);
     console.log(`Runners-up: ${others.join(".")}`);
} 
announce("Alice","Bob","Charlie","David");
// Winner : Alice
//Runners-up: Bob,Charlie,David

//Example 3: Multiple fixed parameters + rest
function createTeam(captain,viceCaptain,...players){
    return {
        captain,
        viceCaptain,
        players
    };
}
let team = createTeam("Virat", "Rohit", "Dhoni", "Hardik", "Bumrah");
console.log(team);
// {
// captain: "Virat",
// viceCaptain: "Rohit",
// players: ["Dhoni", "Hardik", "Bumrah"]
// }

//example 4: Calculate average
{
function average(...numbers){
    let sum = numbers.reduce((total,num) => total + num, 0);
    return sum/numbers.length;
}
console.log(average(10,20,30)); //20
console.log(average(85,90,78,92)); //86.25
}
// example 5 : Filter and collect 


function getEvens(...numbers){
    return numbers.filter(num => num % 2 === 0);
}

console.log(getEvens(1,2,3,4,5,6,7,8));
//  [2, 4, 6, 8]

// example 6 Multiply all by a factor
function multiplyAll(factor,...numbers){
    return numbers.map(num => num * factor);
}
console.log(multiplyAll(2,1,2,3,4)); // [2, 4, 6, 8]
console.log(multiplyAll(10,5,6,7)); // [50, 60, 70]

//Example 7: Combine first, last, and middle

function describePodium(first, second, ...others) {
 console.log(`Gold: ${first}`);
 console.log(`Silver: ${second}`);
 console.log(`Others: ${others.join(", ")}`);
}
describePodium("India", "Australia", "England", "Pakistan", "South Africa");
// Gold: India
// Silver: Australia
// Others: England, Pakistan, South Africa

//8. Spread vs Rest Comparison

// Spread - Expands array into individual elements
let arr = [1,2,3];
console.log(...arr); //Output: 1 2 3 (three separate values)

//REST - Collects individual elements into array
function collect(...items){
    console.log(items); // Output: [1, 2, 3] (one array)
}
collect (1,2,3);

//syntax
// let [variable1, variable2,...] = array!

//Example 1: Basic destructuring
let colors = ["Red","Green","Blue"];
let [first, second , third] = colors;
console.log(first); //"Red"
console.log(second); //"Green"
console.log(third); //"Blue"

// example 2: partial destructuring
{
let numbers = [1,2,3,4,5];
let [first,second] = numbers;
console.log(first); //1
console.log(second); //2
//Rest of the array is ignored
}

//Example 3: Skip elements
{
let numbers = [10, 20, 30, 40, 50];
let [first, , third, , fifth] = numbers;
console.log(first); // 10
console.log(third); // 30
console.log(fifth); // 50
}

//Example 4: Swap variables
let a = 5;
let b = 10;
[a, b] = [b, a]; // Swap
console.log(a); // 10
console.log(b); // 5

//Example 5: With default values
{
let [a = 1, b = 2, c = 3] = [10, 20];
console.log(a); // 10 (from array)
console.log(b); // 20 (from array)
console.log(c); // 3 (default value, array only has 2 elements)
}

//Example 6: Rest in destructuring
{
let numbers = [1, 2, 3, 4, 5];
let [first, second, ...rest] = numbers;
console.log(first); // 1
console.log(second); // 2
console.log(rest); // [3, 4, 5]
}

//Example 7: Nested array destructuring
{
let data = [1, [2, 3], 4];
let [a, [b, c], d] = data;
console.log(a); // 1
console.log(b); // 2
console.log(c); // 3
console.log(d); // 4
}

//Example 8: Function return destructuring
{
function getScores() {
 return [95, 87, 92];
}
let [highest, middle, lowest] = getScores();
console.log(highest); // 95
console.log(middle); // 87
console.log(lowest); // 92
}
//
//10. Object Destructuring
//Syntax
//{
//let { property1, property2 } = object;
//let { property: newName } = object; // Renaming
//}

//Example 1: Basic object destructuring

let student = {
 name: "Rahul",
 age: 20,
 grade: "A"
};
let { name, age, grade } = student;
console.log(name); // "Rahul"
console.log(age); // 20
console.log(grade); // "A"

// Example 2: Order doesn't matter
{
let user = { name : "Alice", age : 25, city : "Mumbai"}
let { city, name, age } = user; // Different order
console.log(name); // "Alice"
console.log(age); // 25
console.log(city); // "Mumbai"
}
//Example 3: Renaming variables
{
let user = {
 username: "karan123",
 email: "karan@email.com"
};
let { username: id, email: mail } = user;
console.log(id); // "karan123"
console.log(mail); // "karan@email.com"
// console.log(username); // Error: username is not defined
}

//Example 4: Default values
let settings = { theme: "dark" };
let { theme, language = "English", notifications = true } = settings;
console.log(theme); // "dark"
console.log(language); // "English" (default)
console.log(notifications); // true (default)

//Example 5: Renaming + Default values
{
let product = { name: "Laptop", price: 50000 };
let { name: productName, price, discount = 0 } = product;
console.log(productName); // "Laptop"
console.log(price); // 50000
console.log(discount); // 0 (default)
}

//Example 6: Nested object destructuring
{
let person = {
 name: "John",
 address: {
 city: "Mumbai",
 pin: 400001,
 country: "India"
 }
};
let { name, address: { city, pin } } = person;
console.log(name); // "John"
console.log(city); // "Mumbai"
console.log(pin); // 400001
}
// Example 7: Function parameter destructuring

function displayUser({ name, age, city = "Unknown" }) {
 console.log(`${name} is ${age} years old and lives in ${city}`);
}
displayUser({ name: "Priya", age: 22, city: "Delhi" });
// Priya is 22 years old and lives in Delhi
displayUser({ name: "Tom", age: 25 });
// Tom is 25 years old and lives in Unknown

//Example 8: Rest with object destructuring
{
let user = {
 name: "Alice",
 age: 25,
 email: "alice@email.com",
 phone: "9876543210",
 city: "Mumbai"
};
let { name, age, ...otherDetails } = user;
console.log(name); // "Alice"
console.log(age); // 25
console.log(otherDetails);
// { email: "alice@email.com", phone: "9876543210", city: "Mumbai" }
}

//Example 9: Destructuring in loops
{
let students = [
 { name: "Rahul", marks: 85 },
 { name: "Priya", marks: 92 },
 { name: "Arjun", marks: 78 }
];
students.forEach(({ name, marks }) => {
 console.log(`${name} scored ${marks}`);
});
// Rahul scored 85
// Priya scored 92
// Arjun scored 78
}

//Example 10: API response destructuring
{
let apiResponse = {
 status: "success",
 data: {
 user: "john_doe",
 posts: 150,
 followers: 1200
 },
 timestamp: "2024-01-15"
};
let {
 status,
 data: { user, followers },
 timestamp
} = apiResponse;
console.log(status); // "success"
console.log(user); // "john_doe"
console.log(followers); // 1200
console.log(timestamp); // "2024-01-15"
}




 




