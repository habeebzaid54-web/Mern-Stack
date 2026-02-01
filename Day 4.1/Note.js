// day 4.1 advanced array methods
//1. array slic()Method
//syntax array_slice(startindex,endindex)
//example 1 
let numbers = [1,2,3,4,5];
let sliced = numbers.slice(1,4);
console.log(sliced); // [2,3,4]
console.log(numbers)//[1,2,3,4,5] (unchanged)

// example 2 
let fruits = ["apple","banana","mango","orange","grape"];
let lastThree = fruits.slice(2);
console.log(lastThree); //["mango","orange","grape"]

// example 3 
let colors = ["red","green","blue","yellow","purple"];
letfirstTwo = colors.slice(0,2);
console.log(firstTwo); //["red""green"]

// example 4
let letters = ["a","b","c","d","e"];
console.log(letters.slice(-2)); //["d","e"];
console.log(letters.slice(1,-1)); //["b","c","d"]

// example 5 
let original = [10,20,30]
let copy = original.slice();
copy[0]=99;
console.log(original); //[10,20,30]
console.log(copy); //[99,20.30]

//2. Array splice() advanced usage
//syntax array.splice(startindex,deletecount,item1,item2)
//example 1 
let colors1 = ["red","green","blue","yellow","purple"];
let removed = colors1.splice(1,2);
console.log(removed); //[:green,"blue"];
console.log(colors1); //["red","yellow","purple"];

// example 2
let numbers3 = [1,2,3,4,5];
numbers3.splice(1,3,10,20,30);
console.log(numbers3); //[1,10,20,30,5];

// example 3
let arr = [1,5];
arr.splice(1,0,2,3,4);
console.log(arr); //[1,2,3,4,5]

// example 4
let items = ["a","b","c","d","e"];
items.splice(-2,2);
console.log(items); //["a","b","c"];

// example 5 
let fruits1 = ["apple","banana","mango"]
fruits1.splice(1,1,"orange")
console.log(fruits1); //["apple","banana","mango"];

// 3. Array sort( method)
// example 1
let fruits2 = ["banana","apple","mango","cherry"];
fruits2.sort()
console.log(fruits2);

// example 2 
let numbers4 = [10,5,40,25,1000];
numbers.sort();
console.log(numbers); //[10,1000,25,40,5]

// example 3 
let scores =[85,92,78,95,88];
scores.sort((a,b)=> b-a);
console.log(scores);

// example 4 
let values = [3,1,4,1,5,9,2,6];
values.sort((a,b) => b-a);
console.log(values); //[9,6,5,4,3,2,1,,1];

// example 5 
let names = ["Charlie","Alice","bob","David"];
names.sort((a,b)=> a.tolowercase().localecompare(b.tolowercase()));
console.log(names); ["Alice","bob","charlie","David"];

// 4. Array join() Method
let colors2 = ["red","green","blue"];
let result = colors.join();
console.log(result); //"red,green,blue"

// example 2 
let words = ["Hello","World","Javascipt"];
let sentence = words.join(" ");
console.log(sentence); //"Hello World JavaScript";

// example 3 
let date = ["2024","12","25"];
let formatted = date.join("-");
console.log(formatted); //"2024-12-25"

// example 4
let letters1 = ["J","a","v","a"];
let word = letters1.join("");
console.log(word); //"Java";

// example 5
let items1 = ["apple","banana","mango"];
let list = items.join("|");
console.log(list); // "apple|banana|mango"

// array to string method
// example 1
let numbers5 = [1,2,3,4,5];
let str = numbers.toString();
console.log(str); // "1,2,3,4,5";
console.log(typeof(str)); //"string"

// example 2 
let nested = [[1,2],[3,4]];
console.log(nested.toString()); //"1,2,3,4";

// example 3 
let fruits3 = ["apple","banana","mango"];
console.log(fruits.toString()); //"apple,banana,mango";
console.log(fruits.join()); //"apple,banana,mango" (same result);

// example 4 
let mixed = [1, "hello", true,3.14];
console.log(mixed.toString()); //"1,hello,true,3.14";

// example 5 
let colors3 = ["red","green","blue"];
console.log("Colors:" +colors3.toString()); // "Colors:red,gree,blue";

// 6. creating arrays with array
// example 1 
let arr1 = new Array();
console.log(arr1); // []

// example 2 
let arr2 = new Array(5);
console.log(arr2); // [empty 5]
console.log(arr2.length); // 5

// example 3 
let arr3 = new Array(1,2,3,4);
console.log(arr3); // [1,2,3,4];

// example 4 
let literal = [5]; //array with one element: 5 
let constructor = new Array(5); //array with length 5
console.log(constructor); //[empty 5];

// example 5
let numbers1 = new Array(3);
numbers[0]=10;
numbers[1]=20;
numbers[2]=30;
console.log(numbers1); //[10,20,30];

//7. Checking if Something is an Array
 // Example 1: Basic array check
// Example 1: Basic array check
let arr4 = [1, 2, 3];
console.log(Array.isArray(arr4)); // true
// Example 2: Checking non-arrays
console.log(Array.isArray("hello")); // false
console.log(Array.isArray(123)); // false
console.log(Array.isArray(true)); // false
// Example 3: Why typeof doesn't work
let numbers2 = [1, 2, 3];
console.log(typeof("numbers2")); // "object" (not helpful!)
console.log(Array.isArray(numbers2)); // true (correct!)
// Example 4: Checking empty array
let empty = [];
console.log(Array.isArray(empty)); // true

// Example 5: Using in conditional
let data1 = [10, 20, 30];
if (Array.isArray(data1)) {
 console.log("It's an array with " + data1.length + " elements");
} else {
 console.log("Not an array");
}

//8. Multi-dimensional Arrays (Deep Dive)
// Example 1: 2D array - Simple grid
let grid = [
 [1, 2, 3],
 [4, 5, 6],
 [7, 8, 9]
];
console.log(grid[0][0]); // 1
console.log(grid[1][2]); // 6
console.log(grid[2][1]); // 8
// Example 2: Student records with multiple data
let students = [
 ["Alice", 20, [85, 90, 92]],
 ["Bob", 21, [78, 85, 88]],
 ["Charlie", 19, [92, 88, 95]]
];
console.log(students[0][0]); // "Alice"
console.log(students[1][2][0]); // 78 (Bob's first score)
// Example 3: Seating arrangement
let classroom = [
 ["Alice", "Bob", "Charlie"]
 ["David", "Eve", "Frank"],
 ["Grace", "Henry", "Iris"]
];
console.log(classroom[0][1]); // "Bob" (front row, middle seat)
console.log(classroom[2][2]); // "Iris" (back row, right seat)
// Example 4: Modifying nested arrays
let matrix = [
 [1, 2],
 [3, 4]
];
matrix[0][1] = 20;
matrix[1][0] = 30;
console.log(matrix); // [[1, 20], [30, 4]]
// Example 5: Iterating through 2D array
let numbers = [
    [1, 2, 3],
 [4, 5, 6]
];
console.log("Row 0:", numbers[0]); // [1, 2, 3]
console.log("Row 1:", numbers[1]); // [4, 5, 6]

//9. Array Length and Empty Elements
// Example 1: Length property
let arr5 = [10, 20, 30, 40];
console.log(arr5.length); // 4
// Example 2: Changing length manually (truncates array)
let numbers = [1, 2, 3, 4, 5];
numbers.length = 3;
console.log(numbers); // [1, 2, 3]
// Example 3: Increasing length creates empty slots
let items2 = [1, 2];
items2.length = 5;
console.log(items2); // [1, 2, empty × 3]
console.log(items2[3]); // undefined
// Example 4: Adding element beyond current length
let colors4 = ["red", "green"];
colors4[5] = "blue";
console.log(colors4); // ["red", "green", empty × 3, "blue"]
console.log(colors4.length); // 6
// Example 5: Clearing an array
let data = [1, 2, 3, 4, 5];
data.length = 0;
console.log(data); // []

//10. Combining Multiple Array Methods
let tags = [" javascript ", " HTML ", " css ", " React "];
let cleaned = [];
cleaned.push(tags[0].trim().toLowerCase());
cleaned.push(tags[1].trim().toLowerCase());
cleaned.push(tags[2].trim().toLowerCase());
cleaned.push(tags[3].trim().toLowerCase());
cleaned.sort();
let result1 = cleaned.join(", ");
console.log(result1); // "css, html, javascript, react"
// Example 2: Slice and reverse
let numbers = [1, 2, 3, 4, 5, 6, 7, 8];
let middle = numbers.slice(2, 6); // [3, 4, 5, 6]
middle.reverse();
console.log(middle); // [6, 5, 4, 3]
// Example 3: Concat and sort
let list1 = ["zebra", "apple"];
let list2 = ["mango", "banana"];
let combined = list1.concat(list2);
combined.sort();
console.log(combined); // ["apple", "banana", "mango", "zebra"]
// Example 4: Splice and push
let queue = ["first", "second", "third"];
let removed1 = queue.splice(0, 1); // Remove first
queue.push(removed1[0]); // Add to end
console.log(queue); // ["second", "third", "first"]
// Example 5: Multiple operations on array
let scores1 = [85, 92, 78, 95, 88];
scores1.push(90); // Add new score
scores1.sort((a, b) => b -- a); // Sort descending
let top3 = scores1.slice(0, 3); // Get top 3
console.log(top3); // [95, 92, 90]

//11. Array Best Practices and Common Patterns
// Example 1: Checking array before operations
let data = [1, 2, 3];
if (Array.isArray(data) && data.length > 0) {
 console.log("First element:", data[0]);
}
// Example 2: Safe access to array elements
let colors4 = ["red", "green", "blue"];
let index = 5;
if (index >= 0 && index < colors4.length) {
 console.log(colors4[index]);
} else {
 console.log("Index out of bounds");
}
// Example 3: Creating a copy before modifying
let original1 = [1, 2, 3, 4, 5];
let copy = original1.slice();
copy.reverse();
console.log(original1); // [1, 2, 3, 4, 5] (unchanged)
console.log(copy); // [5, 4, 3, 2, 1]
// Example 4: Building arrays incrementally
let evenNumbers = [];
evenNumbers.push(2);
evenNumbers.push(4);
evenNumbers.push(6);
evenNumbers.push(8);
console.log(evenNumbers); // [2, 4, 6, 8]
// Example 5: Removing duplicates manually
let nums = [1, 2, 2, 3, 3, 3, 4];
let unique = [];
if (unique.indexOf(nums[0]) === --1) unique.push(nums[0]);
if (unique.indexOf(nums[1]) === --1) unique.push(nums[1]);
if (unique.indexOf(nums[2]) === --1) unique.push(nums[2]);
// Continue pattern...
console.log(unique);

//12. Working with Array Copies vs References
// Example 1: Simple values vs array references
let num1 = 5;
let num2 = num1;
num2 = 10;
console.log(num1); // 5 (unchanged)
//let arr1 = [1, 2, 3];
//let arr2 = arr1;
//arr2[0] = 99;
//console.log(arr1); // [99, 2, 3] (changed!)
// Example 2: Creating true copy with slice
let original2 = [1, 2, 3];
let copy = original2.slice();
copy[0] = 99;
console.log(original2); // [1, 2, 3] (unchanged)
console.log(copy); // [99, 2, 3]
// Example 3: Nested arrays - shallow copy issue
let nested1 = [[1, 2], [3, 4]];
let copy2 = nested1.slice();
copy2[0][0] = 99;
console.log(nested1); // [[99, 2], [3, 4]] (inner array changed!)
// Example 4: Multiple references to same array
let colors4 = ["red", "green", "blue"];
let palette1 = colors4;
let palette2 = colors4;
palette1.push("yellow");
console.log(colors4); // ["red", "green", "blue", "yellow"]
console.log(palette2); // ["red", "green", "blue", "yellow"]
// Example 5: Comparing arrays
let a = [1, 2, 3];
let b = [1, 2, 3];
let c = a;
console.log(a === b); // false (different references)
console.log(a === c); // true (same reference)

//13. Array Manipulation Patterns
// Example 1: Swapping elements
let arr6 = ["a", "b", "c", "d"];
let temp = arr6[0];
arr6[0] = arr6[3];
arr6[3] = temp;
console.log(arr6); // ["d", "b", "c", "a"]
// Example 2: Rotating array (move first to last)
let numbers = [1, 2, 3, 4, 5];
let first = numbers.shift();
numbers.push(first);
console.log(numbers); // [2, 3, 4, 5, 1]
// Example 3: Removing specific value
let items2 = ["apple", "banana", "mango", "banana"];
let index1 = items2.indexOf("banana");
if (index1 !== --1) {
 items.splice(index1, 1);
}
console.log(items2); // ["apple", "mango", "banana"]
// Example 4: Inserting at specific position
let list3 = ["a", "c", "d"];
list3.splice(1, 0, "b");
console.log(list3); // ["a", "b", "c", "d"]
// Example 5: Building array from pieces
let part1 = [1, 2];
let part2 = [3, 4];
let part3 = [5, 6];
let complete = part1.concat(part2).concat(part3);
console.log(complete); // [1, 2, 3, 4, 5, 6]

//14. Array Edge Cases and Gotchas
// Example 1: Empty array is truthy
let arr6 = [];
if (arr6) {
 console.log("Empty array is truthy!"); // This runs!
}
if (arr6.length === 0) {
 console.log("But length is 0"); // Check length instead
}
// Example 2: Negative indices don't work for access
let numbers = [1, 2, 3, 4, 5];
console.log(numbers[-1]); // undefined (not last element!)
console.log(numbers[numbers.length - 1]); // 5 (correct way)
// Example 3: Sort without compare function
let nums1 = [1, 10, 2, 20, 3, 30];
nums1.sort();
console.log(nums1); // [1, 10, 2, 20, 3, 30] (sorted as strings!)
// Example 4: Modifying array during iteration
let items2 = [1, 2, 3, 4, 5];
// Be careful when modifying array you're iterating over
items2.pop();
items2.pop();
console.log(items2); // [1, 2, 3]
// Example 5: Array with holes
let sparse = [1, , , 4];
console.log(sparse.length); // 4
console.log(sparse[1]); // undefined
console.log(sparse[2]); // undefined

//15. Practical Array Applications
// Example 1: Shopping cart
let cart = [];
cart.push("Laptop");
cart.push("Mouse");
cart.push("Keyboard");
console.log("Cart items:", cart.length);
console.log("Items:", cart.join(", "));
// Example 2: Playlist management
let playlist = ["Song1", "Song2", "Song3"];
console.log("Now playing:", playlist[0]);
let played = playlist.shift();
console.log("Played:", played);
console.log("Remaining:", playlist);
// Example 3: High score tracking
let scores2 = [150, 200, 180, 220, 190];
scores2.sort((a, b) => b - a);
console.log("High score:", scores2[0]);
console.log("Top 3:", scores2.slice(0, 3));
// Example 4: Task list
let tasks = ["Buy groceries", "Clean room", "Study JavaScript"];
console.log("Total tasks:", tasks.length);
let completed = tasks.splice(1, 1);
console.log("Completed:", completed[0]);
console.log("Remaining tasks:", tasks);
// Example 5: Contact list
let contacts = [];
contacts.push("Alice: 1234567890");
contacts.push("Bob: 9876543210");
contacts.push("Charlie: 5555555555");
let found = contacts[contacts.indexOf("Bob: 9876543210")];
if (found) {
 console.log("Found contact:", found);
}
