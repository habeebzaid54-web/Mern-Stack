// 1. Introduction to methods
// syntax :     variable.methodName()
// examples

// example 1 : using console.log() method
console.log("Hello world");

// example 2 : using alert() method
alert("welcome to JavaScript!");

// example 3 : calling methods on strings
let text = "JavaScript";
text.toUpperCase();

// example 4 : methods can return values
let message = " hello ";
let cleaned = message.trim();
console.log(cleaned); //"hello"

// example 5 : some methods take arguments
let word = "Mountains";
word.slice(0,5); //"Mount"

// 2. the trim() method
//syntax string.trim()
// examples 1 

let username = "  coding_wizard  ";
let clean = username.trim();
console.log(clean); //"coding_wizard";

//example 2
let email = " user@example.com ";
let cleanEmail = email.trim();
console.log(cleanEmail); //"user@example.com"

// example 3 
let text1 = " hello world ";
console.log(text.trim()); //"hello world" (middle spaces remain)

// example  4
let original = "  test  ";
let trimmed = original.trim();
console.log(original); //"  test  " (still has spaces)
console.log(trimmed); // "test"

// example 5 
let input = "   ";
console.log(input.trim()); //""(empty string)

// 3 strings are immutable
//example  1
let greeting = "hello";
greeting.toUpperCase();
console.log(greeting); //"hello" (unchnaged)

// example  2
let message1 = "Javascript";
let upper = message.toUpperCase();
console.log(message1); //"javascript"(original uncanged)
console.log(upper); // "JAVASCRIPT" (newstring)

//example 3 
let word1 = "cat";
word1[0] = "b"; // this doesnot work!
console.log(word1); // "cat" (still unchanged)

// example 4 
let text2 = " HELLO ";
let result = text2.trim().toLowerCase();
console.log(text); // "  HELLO  "(original)
console.log(result); //"hello" (new string)

//example 5 
let first = "Hello";
let second = "World";
let combined = first + second;
console.log(first); //"Hello" (unchanged)
console.log(combined); // "Hello World" (new string)

// 4. case conersion method
//example 1 
let msg = "JavaScript is Fun";
console.log(msg.toUpperCase()); //"JAASCRIPT IS FUN"

//Example 2 
let shout = "STOP YELLING";
console.log(shout.toLowerCase()); // stop yelling"

// example 3 
let userInput = "YeS";
if (userInput.toLowerCase() === "yes"){
    console.log("User agreed")
}

// example 4
let mixed = "HeLLo WoRLd";
console.log(mixed.toLowerCase()); //"hello world"
console.log(mixed.toUpperCase()); // "HELLO WORLD"

// EXAMPLE 5
let email1 = "User@EXAMPLE.COM";
console.log(email1.toLowerCase); // "user@example.com"

//5 . string methods with arguments
//examples 1
let str = "Hello World";
console.log(str.indexOf("W")); //6
console.log(str.indexOf("o")); //4 (first occurence)

//example 2
let sentence = "I love Javascript";
console.log(sentence.indexOf("love")); //2
console.log(sentence.indexOf("Java")); //7

//example 3 
let text3 = "Hello World"
console.log(text3.indexOf("z")); //-1

//example 4
let word2 = "JavaScript";
console.log(word2.indexOf("java")); //-1 (case matters!)
console.log(word1.indexOf("Java")); // 0

// example 5
let message2 = "Welcome to coding";
if (message2.indexOf("coding") !== -1){
    console.log("Found the word coding!");
}

// method chaining
//example 1 
let msg1 = "  hello  ";
let result1 = msg1.trim().toUpperCase();
console.log(result1); // 

// example 2 
let input1 = " JAVASCRIPT ";
let clean2 = input1.trim().toLowerCase().slice(0, 4);
console.log(clean); //"java"

// example 3 
let username1 = "UserName123";
let processed = username.trim().toLowerCase();
console.log(processed); //"username123"

// example 4
let text4 = " Hello World ";
let output = text4.trim().toUpperCase();
console.log(output); //"HI WORLD"

// EXAMPLE 5
let word3 = "javascript";
console.log(word.slice(0, 4).toUpperCase()); //"JAVA"
console.log(word.toUpperCase().slice(0, 4)); //"JAVA" (same result)

// slicing strings
//syntax string.slice(startIndex, endIndex
// Example 1
let word4 = "Mountains"
console.log(word4.slice(0, 5)); //"Mount"
console.log(word4.slice(5)); //"ains"

// example 2
let text5 = "JavaScript";
console.log(text.slice(4,0)); //"Script"

// example 3
let message3 = "Hello World";
console.log(message.slice(6)); //"World"

// example 4
let lang = "JavaScript";
console.log(lang.slice(-6)); //"Script"
console.log(lang.slice(0, -6)); //"Java"

// example 5
let name = "Alexander";
console.log(name.slice(0,1)); //"A" (first)
console.log(name.slice(-1)); //"r" (last)

//8. Replacing Substring
//Syntax: string.replace(oldValue, newValue)

// Example 1: Basic replacement
let fruit = "I love apple pie";
console.log(fruit.replace("apple", "cherry")); // "I love cherry pie"
// Example 2: Only first occurrence is replaced
let text6 = "I love apple pie and apple juice";
console.log(text6.replace("apple", "orange"));
// "I love orange pie and apple juice"
// Example 3: Case sensitivity
let message4 = "Hello hello HELLO";
console.log(message4.replace("hello", "hi")); // "Hello hi HELLO"
// Example 4: Replacing spaces
let sentence1 = "Hello World";
console.log(sentence1.replace(" ", "-")); // "Hello-World"
// Example 5: Chaining with replace
let str1 = " javascript ";
let result2 = str1.trim().replace("java", "type");
console.log(result2); // "typescript"

//9. Introduction to Arrays
//Syntax: let arrayName = [item1, item2, item3];

// Example 1: Creating a simple array
let colors1 = ["red", "green", "blue"];
console.log(colors1); // ["red", "green", "blue"]
// Example 2: Accessing array elements (0-indexed)
let fruits1 = ["apple", "banana", "mango"];
console.log(fruits1[0]); // "apple"
console.log(fruits1[2]); // "mango"
// Example 3: Arrays with different data types
let mixed1 = ["hello", 42, true, 3.14];
console.log(mixed1[1]); // 42
console.log(mixed1[3]); // 3.14
// Example 4: Array length property
let numbers1 = [10, 20, 30, 40];
console.log(numbers1.length); // 4
// Example 5: Accessing last element
let items = ["first", "second", "third", "fourth"];
let lastIndex = items.length - 1;
console.log(items[lastIndex]); // "fourth"

//10. Arrays are Mutable
// Example 1: Changing an element
let fruits = ["mango", "apple", "litchi"];
fruits[0] = "banana";
console.log(fruits); // ["banana", "apple", "litchi"]
// Example 2: Modifying multiple elements
let numbers = [1, 2, 3, 4];
numbers[0] = 10;
numbers[3] = 40;
console.log(numbers); // [10, 2, 3, 40]
// Example 3: Changing last element
let colors = ["red", "green", "blue"];
colors[colors.length - 1] = "yellow";
console.log(colors); // ["red", "green", "yellow"]
// Example 4: Arrays vs Strings mutability
let arr = ["a", "b", "c"];
arr[0] = "z"; // Works!
console.log(arr); // ["z", "b", "c"]

let str2 = "abc";
str2[0] = "z"; // Doesn't work
console.log(str); // "abc" (unchanged)

// Example 5: Updating based on condition
let scores = [85, 90, 75, 88];
if (scores[2] < 80) {
 scores[2] = 80; // Bump up the low score
}
console.log(scores); // [85, 90, 80, 88]

