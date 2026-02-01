// Day 14 Async / await
//The Problem with Promise Chains
// Using Promise Chains (The Old Way)
/*fetchUserData()
 .then((user) => {
 console.log("User:", user);
 return fetchUserPosts(user.id);
 })
 .then((posts) => {
 console.log("Posts:", posts);
 return fetchPostComments(posts[0].id);
 })
 .then((comments) => {
 console.log("Comments:", comments);
 })
 .catch((error) => {
 console.log("Error:", error);
 });
*/
 //The Solution with Async/Await
 //Using Async/Await (The New Way)

 // Using Async/Await (The New Way)
async function getUserContent() {
 try {
 const user = await fetchUserData();
 console.log("User:", user);

 const posts = await fetchUserPosts(user.id);
 console.log("Posts:", posts);

 const comments = await fetchPostComments(posts[0].id);
 console.log("Comments:", comments);
 } catch (error) {
 console.log("Error:", error);
 }
}
getUserContent();

//2. The async Keyword
//Example 1: Normal Function vs Async Function
// Normal Function
function normalGreeting(){
   return "Hello, student!";
}

console.log(normalGreeting());
//  "Hello, Student!" (regular string)

//Async function
async function asyncGreeting() {
    return "Hello,student!";
}

console.log(asyncGreeting());
// / Output: Promise { "Hello, Student!" } (Promise object)

// To get the value from async function
asyncGreeting().then((message) => {
 console.log(message);
 // Output: "Hello, Student!"
});

//Example 2: Async Function Returning Different Values
// Returning a string
async function getCourseName() {
 return "JavaScript Fundamentals";
}
getCourseName().then(name => console.log(name));
// Output: "JavaScript Fundamentals"


// Returning a number
async function getStudentCount() {
 return 50;
}
getStudentCount().then(count => console.log(count));
// Output: 50


// Returning an object
async function getStudentInfo() {
 return {
 name: "Ali",
 rollNo: 101,
 course: "Web Development"
 };
}
getStudentInfo().then(info => console.log(info));
// Output: { name: "Ali", rollNo: 101, course: "Web Development" }

//Example 3: Async Function with Errors
async function divideNumbers(a, b) {
 if (b === 0) {
 throw new Error("Cannot divide by zero!");
 }
 return a / b;
}
// Success case
divideNumbers(10, 2)
 .then(result => console.log("Result:", result))
 .catch(error => console.log("Error:", error.message));
// Output: Result: 5

// Error case
divideNumbers(10, 0)
 .then(result => console.log("Result:", result))
 .catch(error => console.log("Error:", error.message));
// Output: Error: Cannot divide by zero!

//3. The await Keyword
function orderCoffee() {
 console.log("Order placed");
 makeCoffee(); // This takes time, but you don't wait
 console.log("Do other things while coffee is being made");
}

//With await (Blocking):
async function orderCoffee() {
 console.log("Order placed");
 await makeCoffee();  // You WAIT here until coffee is ready
 console.log("Coffee received, now I can drink it");
}

//Example 1: Basic await Usage
// Simulating an API call that takes 2 seconds
function fetchStudentData() {
 return new Promise((resolve) => {
 setTimeout(() => {
 resolve({ name: "Ahmed", grade: "A" });
 }, 2000);
 });
}
async function displayStudent() {
 console.log("Fetching student data...");

 // Execution pauses here for 2 seconds
 const student = await fetchStudentData();

 // This line won't run until the Promise resolves
 console.log("Student Name:", student.name);
 console.log("Student Grade:", student.grade);
}
displayStudent();
// Output after 2 seconds:
// Fetching student data...
// Student Name: Ahmed
// Student Grade: A

//4. Sequential Execution: The Power of await
function generateRollNumber() {
 return new Promise((resolve) => {
 const delay = Math.random() * 2000; // Random delay up to 2 seconds
 setTimeout(() => {
 const rollNo = Math.floor(Math.random() * 100) + 1;
 console.log("Generated Roll No:", rollNo);
 resolve();
 }, delay);
 });
}
// WITHOUT await (chaotic order)
/*async function assignRollNumbersChaotic() {
 console.log("--- Starting Assignment ---");

 generateRollNumber(); // Starts
 generateRollNumber(); // Starts immediately
 generateRollNumber(); // Starts immediately

 console.log("--- Assignment Complete ---");
}
assignRollNumbersChaotic();
// Output (unpredictable order):
// --- Starting Assignment ---
// --- Assignment Complete ---
// Generated Roll No: 45
// Generated Roll No: 78
// Generated Roll No: 23
*/
//WITH await (predictable order)
async function assignRollNumbersOrdered() {
 console.log("--- Starting Assignment ---");

 await generateRollNumber(); // Waits for first to complete
 await generateRollNumber(); // Then starts and waits for second
 await generateRollNumber(); // Then starts and waits for third

 console.log("--- Assignment Complete ---");
}
assignRollNumbersOrdered();
// Output (guaranteed order):
// --- Starting Assignment ---
// Generated Roll No: 45
// Generated Roll No: 78
// Generated Roll No: 23
// --- Assignment Complete ---

//Example: Processing Exam Submissions
function processExam(studentName) {
 return new Promise((resolve) => {
 setTimeout(() => {
 const score = Math.floor(Math.random() * 100);
 console.log(`${studentName}: ${score} marks`);
 resolve(score);
 }, 1000);
 });
}
async function gradeExams() {
 console.log("Grading started...");

 const score1 = await processExam("Ali");
 const score2 = await processExam("Sara");
 const score3 = await processExam("Ahmed");

 const average = (score1 + score2 + score3) / 3;
 console.log("Class Average:", average.toFixed(2));
}
gradeExams();
// Output (each line after 1 second):
// Grading started...
// Ali: 87 marks
// Sara: 92 marks
// Ahmed: 78 marks
// Class Average: 85.67

//5. Refactoring Promise Chains to Async/Await
//Example 1: Traffic Light System
function changeLight(color, duration) {
 return new Promise((resolve) => {
 setTimeout(() => {
 console.log(`Traffic Light: ${color}`);
 resolve();
 }, duration);
 });
}
// Promise Chain
/*changeLight("RED", 3000)
 .then(() => changeLight("YELLOW", 1000))
 .then(() => changeLight("GREEN", 3000))
 .then(() => console.log("Traffic cycle complete"))
 .catch((error) => console.log("Error:",error));
*/
 //New Way (Async/Await):
 async function trafficLightCycle() {
 try {
 await changeLight("RED", 3000); // Stop for 3 seconds
 await changeLight("YELLOW", 1000); // Get ready for 1 second
 await changeLight("GREEN", 3000); // Go for 3 seconds
 console.log("Traffic cycle complete");
 } catch (error) {
 console.log("Error:", error);
 }
}
trafficLightCycle();

