// day 4.1 Advanced Array Methods 
//Section 1 
// question 1
let numbers = [10,20,30,40,50,60,70];
let indexednumbers = numbers.slice(2, 5);
let slicednumbers = numbers.slice(-3);

console.log(indexednumbers);// 30,40,50
console.log(slicednumbers); //50,60,70

console.log(numbers);

//question 2 
let songs = ["Song1","Song2","Song3","Song4","Song5","Song6","Song7"];
let morningplaylist = songs.slice(0,3);
let eveningplaylist = songs.slice(-2);
let negativeindex = songs.slice(1, -0);


console.log(morningplaylist) //song1 2 3
console.log(eveningplaylist) // song 6 7
console.log(negativeindex); //doesnot modify returns the new array

//section 2 
// question 1 
let colors = ["red","green","blue","yellow","purple","orange"];
let removedElements = colors.splice(2,2);
console.log(removedElements);
console.log(colors);

//question 2 
let numbers1 = [1,2,3,7,8,9];
 numbers1.splice(3,0,4,5,6);
 console.log(numbers1);

 // section 3 array sort() method
 //question 1 
 let fruits = ["banana","apple","mango","cherry","orange"];
 let sortedarray = fruits.sort();
console.log(sortedarray);

 let nums = [5,10,1,100,25]
 console.log(nums.sort());

 //question 2 
 let score = [78,92,85,88,95,73];
 score.sort((a,b)=>a-b);
 console.log("Ascending order:" ,score);

 score.sort((a,b)=>b-a);
console.log("Descending order:",score);

console.log("Highest score:", score[0]);// 95
console.log("Lowest score:",score[score.length-1] ); //73

// section 4 
// question 1 
 let words = ["JavaScript", "is", "awesome"]
 console.log(words.join(" ")); // JavaScript is awesome
 console.log(words.join("-")); // JavaScript-is-awesome
 console.log(words.join('')); // JavaScriptisawesome

 // queston 2 
 let dateArray = ["2024","12","25"];
 console.log(dateArray.join("/")); // 2024/12/25
 console.log(dateArray.join("-"));// 2024-12-25
 let timearray = dateArray.join(":");// 2024:12:25
 console.log(timearray);

 // sectiion 5 array to string
 //question1 
 let numbers2 = [1,2,3,4,5,];

 // convert array to string
 let stringResult = (numbers2.toString());
 console.log("tostring() result:", stringResult);// to string() result:1,2,3,,4,5
 
 // print the  result and type of
 console.log(typeof(stringResult));//string

// array to string using join() without arguments
 let joinResult = numbers2.join();

// print join result and its type
console.log("join() result:", joinResult); //join() result:1,2,3,4,5
console.log("type:", typeof joinResult);// type: string



// question 2 
let grid = [[1,2],[3,4],[5,6]];
console.log(grid.toString());
console.log(grid.join());


// section 6
// question 1 
let emptyArray = new Array()

let lengthArray = new Array(5);

let elementsArray = new Array (10,20,30);

console.log("Empty Array:", emptyArray,"Length:", emptyArray.length);
console.log("Array with length 5:",lengthArray,"Length:");
console.log("Array with Elements:",elementsArray.length);

// section 11 
//question 2

let morningTasks = ["Exercise","Breakfast","Study"];
let eveningTasks = ["Dinner","Reading","Sleep"];
console.log(morningTasks.concat(eveningTasks).sort());
console.log(eveningTasks.splice(3,0,"Lunch"));
console.log(morningTasks, eveningTasks);

 // section 12 
 // question 1
 let original = [1,2,3,4,5] ;
 let reference = original;
 let copy = original.slice(0,0);
  reference[0] = 99;
 copy[0]=88;
console.log(original); // 
console.log(reference);// [99,2,3,4,5]
console.log(copy);// [99,2,3,4,5]


// question 2
let colors1 = ["red","green","blue"] ;
let palatte1 = colors1;
let  palatte2 = colors1;
palatte1.push("yellow")
console.log(colors1,palatte1,palatte2);

//section 13 array manipulation
//question 1'

let numbers3 = [10,20,30,40,50];
numbers3.shift();
numbers3.push();





