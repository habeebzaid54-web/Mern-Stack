//Section 1 : String Methods .trim(),Case coversion)
//Question 1 

let userInput ="  HeLLo JaVaScRiPt  "
let cleanInput = userInput.trim().toLowerCase();
console.log("userInput:", userInput);//userInput:   HeLLo JaVaScRiPt   
console.log("cleanInput:", cleanInput); //cleanInput:hello javascript

//QUESTION 2
let email ="  USER@EXAMPLE.COM  "
let formattedEmail = email.trim().toLowerCase();
console.log(formattedEmail);


//Section 2
//QUESTION 1  indexof()Method
let sentence = "JavaScript is awesome and JavaScript is fun";
console.log(sentence.indexOf("awesome"));
console.log(sentence.indexOf("javaScript"));
console.log(sentence.indexOf("python"));

//QUESTION 2
let message = "Welcome to coding class";


if (message.indexOf("coding") !== -1) {
     console.log("Found coding!")
} else {
    console.log("Coding not found")
}

//section 3 method chaining
//question 1 
let rawData = "  MESSY iNpuT  "
let processedData = rawData.trim().toLowerCase();
console.log(rawData, processedData );

//QUESTION 2  
let password = " Myp@ssw0rd123 ";
let securePassword = password.trim().toUpperCase().slice(0, 8);
console.log("securePassword:", securePassword);// securePassword: // MYP@SSW0

// section 4  string slicing 
//QUESTION 1 :
let fullName = "Alenxander Hamilton"
let firstName = fullName.slice(0, 9);
let lastName = fullName.slice(10);
console.log(firstName, lastName);

// QUESTION 2 
let phone = "9876543210"
let areaCode = phone.slice(0, 3)
let lastFour = phone.slice(-4)
console.log(`Area code: ${areaCode}, lastFour: ${lastFour}`);

// section 5 Replace Method
//question 1 : 
let announcement = "The event will happen on Monday and Monday only";
let updatedAnnouncement = announcement.replace("Monday", "Friday")

console.log(announcement, updatedAnnouncement);

//question 2:
let template = "Hello NAME. welcome to our website"
let personalizedMessage = template.replace("NAME", "Alice");
console.log(personalizedMessage);

// Section 6 : Basic Arrays
//Question 1
let colors = ["red","green","blue","yellow"];
console.log(colors);
console.log(colors[0]);
console.log(colors[colors.length-1]);
console.log(colors.length)

//QUESTION 2
let score = [85,92,78,90,88];

// print the score at index 2
console.log(score[2]);

// change the first score to 95
score[0]=95;

//print modified array
console.log(score);

//add first two scores and print sum
let sum = score[0] + score[1];
console.log(sum);

// SECTION 7
//QUESTION 1
//start with an empty array
let playlist = [];
console.log(playlist);

// Add songs to the end
 playlist.push("Song1");
 playlist.push("Song2");

 // remove the last song and store in variable
let removedsong = playlist.pop();

// add song in a beginning
playlist.unshift("Song0");

// print the final playlist
console.log(playlist);

// print the removed song
console.log(removedsong);

// question 2 

// create an array queue
let queue = ["First","Second","Third"];

//using shift to remove first person
let served1 = queue.shift();

// use push() to add fourth 
queue.push("Fourth");

// use shift() to remove the next person
let served2 = queue.shift();

// print the remaining queue 
console.log(queue);

// print people who were served
console.log(served1, served2);

// section 8 : search methods
// question 1

let fruits = ["apple","banana","mango","orange","banana"];
console.log(fruits.indexOf("mango"));
console.log(fruits.indexOf("banana"));
console.log(fruits.indexOf("grape"));

// question 2 : 
let inventory = ["laptop","mouse","keyboard","monitor"];
if (inventory.includes("mouse")) {
    console.log("mouse is available");
}

// check if printer is in the inventory
if(inventory.includes("printer")) {
    console.log("printer is available")
} else {
    console.log("printer is not available")
}
 
 // section 9 concat and reverse

 let morningClasses = ["Math","English","science"]
 let afternoonClasses = ["History","Art","PE"];

let fullSchedule = morningClasses.concat(afternoonClasses)
console.log(fullSchedule);
console.log(fullSchedule.length);

//question 2 

let numbers = [1,2,3,4,5];
let reversedarray = numbers.reverse();
console.log(reversedarray);
console.log(numbers);

// section 10 :
// question 1 splice
let months = ["jan","Feb","Mar","Jun"];
 months.splice(3,0,"Apr");
console.log(months);
console.log(months[2],months[3],months[4]);

// question 2
let students = ["Alice","Bob","Charlie","David","Eve",]
 students.splice(2,1,"Grace");
 students.splice(2,0,"Frank");
 console.log(students) ;

// section 11 array reference
// question 1
let original = ["1","2","3"];
 reference = original;
reference[0] = [99];
console.log(original);
console.log(reference);
// it is noted that original and reference both prints the same list 2,3


//question 2 
let arr1 = [1,2,3]
let arr2 = [1,2,3] 
console.log(arr1 == arr2);

console.log(arr1 === arr2);


















