// Day 13 Asynchronus Java Script - Callbacks & promices
//java script is Single - Threaded
//Synchronous Execution (The Default Behavior)

console.log("Step 1 : Starting the program");
console.log(" Step 2 : Doing some work");
console.log(" Step 3 : Finishing up");

// Output (always in this exact order):
// // Step 1: Starting the program
// Step 2: Doing some work
// Step 3: Finishing up

//The Blocking Problem
/*console.log(" Before the long calculation");

//Imagine this loop takes 5 seconds
for (let i = 0; i<5000000000; i++){
    // Heavy calculation
}

console.log(" After the long calculation");

//During those 5 seconds, your entire webpage freezes!
//Users can't click buttons, scroll, or do anything.*/

//2. Synchronous vs. Asynchronous Operations
 // All of these are synchronous (instant)

 let x = 10;
 let y = 20;
 let sum = x + y;
 console.log(sum); //30

 let name = "Alice";
 let greeting = "Hello." + name;
 console.log(greeting); //Hello, Alice

 //Asynchronous Code: Operations That Take Time
 /*console.log("Starting");

 //  This is ASYNCHRONOUS - it doesn't block
 setTimeout(()=> {
    console.log("This appears after 2 seconds");
 },2000);

 console.log("Ending");

 // Output:
// Starting
// Ending
// (2 seconds pass...)
// This appears after 2 seconds*/

// 3. I/O Bound vs. CPU Bound Tasks

// CPU Bound - The processor is working hard
function fibonacci(n){
    if(n <= 1) return n ;
    return fibonacci(n-1) + fibonacci(n-2);
}

console.log("Calculating...");
let result = fibonacci(40); //This will take several seconds
console.log("Result:", result);
console.log("Done!");

// During the calculation, JavaScript is BLOCKED
// Your webpage will freeze

//I/O Bound Tasks
// I/O Bound - Waiting for external resource
/*fetch('https://api.example.com/data')
    .then(response => response.json())
    .then(data => console.log(data));

    console.log("Request sent, but not waiting!");

    // JavaScript doesn't freeze while waiting for the server
// It continues executing other code*/

//4. setTimeout: Your First Async Function
console.log(" 1. Program starts");

setTimeout(() => {
    console.log(" 2. This runs after 2 seconds");
},2000);

console.log(" 3. Program continues immediately");
// Output:
// 1. Program starts
// 3. Program continues immediately
// (2 seconds later...)
// 2. This runs after 2 seconds

//Multiple Timers
console.log("Open CGC Portal");

setTimeout(() => {
    console.log("Header loaded");
},1000);

setTimeout(() => {
    console.log("Student data loaded")
},2000);

setTimeout(() => {
    console.log("Footer loaded");
},500);

console.log("Portal structure ready");
// Output:
// Open CGC Portal
// Portal structure ready
// Footer loaded (after 0.5s)
// Header loaded (after 1s)
// Student data loaded (after 2s)

//Real Example: Form Submission Simulation

function submitForm() {
 console.log("Submitting form...");

 setTimeout(() => {
 console.log("Form submitted successfully!");
 console.log("Redirecting to dashboard...");
 }, 1500);

 console.log("Please wait...");
}
submitForm();
// Output:
// Submitting form...
// Please wait...
// (1.5 seconds later...)
// Form submitted successfully!
// Redirecting to dashboard...

//5. Callback Functions
//Simple callback example
function greet(name, callback) {
 console.log("Hello, " + name);
 callback(); // Execute the callback
}
function sayGoodbye() {
 console.log("Goodbye!");
}
greet("Alice", sayGoodbye);
// Output:
// Hello, Alice
// Goodbye!

//Callbacks with Asynchronous Operations
function fetchStudentData(studentId, callback) {
 console.log("Fetching data for student ID:", studentId);

 // Simulate database delay
 setTimeout(() => {
 let studentData = {
 id: studentId,
 name: "Rahul Sharma",
 course: "Computer Science"
 };

 console.log("Data fetched successfully!");
 callback(studentData); // Pass data to callback
 }, 2000);
}
function displayStudent(data) {
 console.log("Displaying student:");
 console.log("Name:", data.name);
 console.log("Course:", data.course);
}
fetchStudentData(101, displayStudent);
// Output:
// Fetching data for student ID: 101
// (2 seconds later...)
// Data fetched successfully!
// Displaying student:
// Name: Rahul Sharma
// Course: Computer Science

//Real-World Analogy: Car Service
function serviceVehicle(carModel, phoneNumber) {
 console.log("Received", carModel, "for service");
 console.log("Customer can leave now");

 setTimeout(() => {
 console.log("Service complete!");
 phoneNumber(); // Call the customer back
 }, 3000);
}
function customerCallback() {
 console.log("📞 Ring ring! Your car is ready!");
 console.log("Customer returns to pick up car");
}
serviceVehicle("Honda City", customerCallback);
// Output:
// Received Honda City for service
// Customer can leave now
// (3 seconds later...)
// Service complete!
// 📞 Ring ring! Your car is ready!
// Customer returns to pick up car

//6. Callback Hell (The Pyramid of Doom)
//Example: Sequential Tasks
// Task: Change background color in sequence
// Red (1s) // Red (1s) →→ Orange (1s) Orange (1s) →→ Gr Green (1s) een (1s) →→ Blue (1s) Blue (1s)
function changeColor(color, delay, callback) {
 setTimeout(() => {
 document.body.style.backgroundColor = color;
 console.log("Changed to", color);
 if (callback) callback();
 }, delay);
}
// THE PYRAMID OF DOOM 😱
changeColor("red", 1000, () => {
 changeColor("orange", 1000, () => {
 changeColor("green", 1000, () => {
 changeColor("blue", 1000, () => {
 console.log("All colors done!");
 });
 });
 });
});

//7. Promises: The Solution
// Creating a Promise
let myPromise = new Promise((resolve, reject) => {
 // Asynchronous operation here
 let success = true;

 if (success) {
 resolve("Operation successful!"); // Fulfill the promise
 } else {
 reject("Operation failed!"); // Reject the promise
 }
});

//Basic Promise Example
let internetSpeed = "fast";
let downloadFile = new Promise((resolve, reject) => {
 console.log("Download started...");

 setTimeout(() => {
 if (internetSpeed === "fast") {
 resolve("File downloaded successfully!");
 } else {
 reject("Download failed: Slow internet");
 }
 }, 2000);
});
console.log("Download initiated");
console.log(downloadFile); // Promise { <pending> }

//Real Example: Database Operation
function saveToDatabase(data) {
 return new Promise((resolve, reject) => {
 console.log("Saving to database...");

 setTimeout(() => {
 let dbAvailable = true;

 if (dbAvailable) {
 resolve({
 message: "Data saved successfully",
 id: 12345,
 timestamp: new Date()
 });
 } else {
 reject("Database connection failed");
 }
 }, 1500);
 });
}
let savePromise = saveToDatabase({ name: "John", age: 25 });
console.log(savePromise); // Promise { <pending> }

//8. Consuming Promises: .then() and .catch()
{
let promise = new Promise((resolve, reject) => {
 setTimeout(() => {
 resolve("Success! Data is here.");
 }, 1000);
});
promise.then((message) => {
 console.log(message); // "Success! Data is here."
});
}
//The .catch() Method
let promise = new Promise((resolve, reject) => {
 setTimeout(() => {
 reject("Error! Something went wrong.");
 }, 1000);
});
promise.catch((error) => {
 console.log(error); // "Error! Something went wrong."
});

//Using Both Together
let loginStatus = "success"; // Try changing to "failure"
let loginPromise = new Promise((resolve, reject) => {
 setTimeout(() => {
 if (loginStatus === "success") {
 resolve("Login successful! Welcome back.");
 } else {
 reject("Login failed! Invalid credentials.");
 }
 }, 1500);
});
loginPromise
 .then((message) => {
 console.log("✅ ", message);
 console.log("Redirecting to dashboard...");
 })
 .catch((error) => {
 console.log("❌ ", error);
 console.log("Please try again.");
 });

 //9. Promise Chaining: Escaping Callback Hell
 function step1() {
 return new Promise((resolve) => {
 setTimeout(() => {
 console.log("Step 1 complete");
 resolve("Data from step 1");
 }, 1000);
 });
}
function step2(previousData) {
 return new Promise((resolve) => {
 setTimeout(() => {
 console.log("Step 2 complete");
 console.log("Received:", previousData);
 resolve("Data from step 2");
 }, 1000);
 });
}
function step3(previousData) {
 return new Promise((resolve) => {
 setTimeout(() => {
 console.log("Step 3 complete");
 console.log("Received:", previousData);
 resolve("Final result");
 }, 1000);
 });
}
// CLEAN PROMISE CHAIN ✨
step1()
 .then((result1) => {
 return step2(result1);
 })
 .then((result2) => {
 return step3(result2);
 })
 .then((finalResult) => {
 console.log("All done!", finalResult);
 })
 .catch((error) => {
 console.log("Error at some step:", error);
 });

// refactoring the color change Example
//Before (callback Hell)

changeColor("red",1000,()=> {
    changeColor("orange", 1000,()=> {
        changeColor("green",1000,()=> {
            changeColor("blue",1000,()=>{
                console.log("Done!")
            });
        });
    });
});

//After (Promise Chain):
function changeColorPromise(color,delay){
    return new Promise((resolve) => {
        setTimeout(() => {
            document.body.style.backgroundColor = color;
            console.log("Changed to",color);
            resolve();
        },delay);
    });
}

//Clean, flat, readable!
changeColorPromise("red",1000)
.then(() => {
    return changeColorPromise("orange",1000);
})
.then(() => {
    return changeColorPromise("green",1000);
})
.then(() => {
    return changeColorPromise("blue",1000);
})
.then(() => {
    console.log("All colors complete!");
})
.catch((error) => {
    console.log("Error:",error);
});

//Real-World Example: User Registration (Refactored)
//Before (Callback Hell):

registerUser("john_doe",() => {
    sendVerificationEmail(() => {
        updateDatabase(() => {
            sendWelcomeSMS(() => {
                console.log("Registeration complete!");
            });
        });
    });
});

//After (Promise Chain):
function registerUser(username) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("✔ User registered:", username);
            resolve(username);
        },1000);
    });
}

function sendVerificationEmail(username){
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("✔ verification email send to",username);
            resolve(username);
        },1000)
    });
}

function UpdateDatabase(username) {
    return new Promise ((resolve) => {
        setTimeout(()=> {
            console.log("✔ Database Updated for", username);
            resolve(username);
        },1000);
    });
}

function sendWelcomeSMS(username){
    return new Promise ((resolve) => {
        setTimeout(()=> {
            console.log("✔ Welcome SMS send to", username);
            resolve(username);
        },1000);
    });
}

//Beautiful, readable chain!
registerUser("john_doe")
.then(sendVerificationEmail)
.then(UpdateDatabase)
.then(sendWelcomeSMS)
.then((username) => {
    console.log("💐 Registeration complete for", username);
})
 .catch((error) => {
    console.log("❌ Registeration failed:",error);
 });

 // Passing Data Through the Chain
  function getUser(userId){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id : userId, name : "Alice"});
        },1000);
    });
  }

  function UserOrders(user){
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                user : user,
                orders: ["Order1","Order2","Order3"]
            });
        },1000);
    });
  }

  function calculateTotal(data){
    return new Promise((resolve) =>{
        setTimeout(() => {
            resolve({
                user: data.user,
                orders: data.orders,
                total: 2500
            });
        },1000);
    });
  }

  getUser(101)
   .then((user) => {
    console.log("Got user:", user.name);
    return getUserOrders(user);
   })
   .then((data) => {
    console.log("Got orders:", data.orders);
    returncalculateTotal(data);
   })
   .then((finalData) => {
    console.log("User:", finalData.user.name);
    console.log("Total orders:", finalData.orders.length);
    console.log("Total amount:",finalData.total);
   })
   .catch((error) => {
    console.log("Error:",error);
   });



















