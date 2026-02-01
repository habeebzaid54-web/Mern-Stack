// Day 06 
//Section 1: Basic Object Literals
//Question 1: Create an object called car with the following properties:

let car = {brand:"Tesla", model: "Model 3", year:2024, color:"White"}
console.log(car.brand);
console.log(car.year);

//Question 2: Create an object called movie with properties'
let movie = {title:"Inception",
    director: "Chirstopher Nolan",
    year: 2010,
    rating: 8.8
};
console.log(movie["director"]);
console.log(movie.rating);

//Section 2: Modifying Objects
//Question 1: Create an object student with:
let student = {
    name: "John",
    age: 20,
    grade:"B"
};
student.grade = "A";
student.city = "Mumbai"
delete student.age
console.log(student);

// Question 2: Create an object product with:

let product = {
 name : "Laptop",
price : 50000
};
product.price = 45000
product.brand = "Dell"
product.instock = true;
console.log(product);

//Section 3: Nested Objects
//Question 1: Create a nested object called classroom with the following structure:
let classroom = {
    teacher: {name:"Ms.Smith", subject:"Math"},
    student1: {name:"Alice", grade:"A"},
    student2: {name:"Bob", grade:"B+"}
};
console.log(classroom.teacher.name);
console.log(classroom.student1.grade);
console.log(classroom.student2.grade);  

//Question 2: Create an object company with nested objects:
let company = {
    engineering: {employees: 40, manager:"John"},
    sales:{employees: 25, manager:"Sarah"}
};
console.log(company.sales.employees);
console.log(company.engineering.manager); //"Sarah" "John"

company.engineering.employees = 45;
console.log(company.engineering.employees); //45

//Section 4: Array of Objects
//Question 1: Create an array called students containing three student objects:

let students = [
    {student1 : "Emma", age:20, grade:"A"},
    {student2 : "Bob", age:21, grade:"B"},
    {student3 : "Olivia", age:19, grade:"A+"}
];
console.log(students[0].student1);
console.log(students[2].grade);
console.log(students.length); //3

//Question 2: Create an array called products with these objects:
 let products = [
    {product1 :  101, name:"Laptop", price:30000},
    {product2 :  102, name:"Smartphone", price:20000},
    {product3 :  103, name:"Tablet", price:15000}    
 ];
console.log(products[1].name);  // "Laptop"
console.log(products[0].price); // 30000   
 products.push( {product4 :  104, name:"Smartwatch", price:15000} );
 console.log(products.length); // 4   
 
 //Section 5: Complex Array of Objects
 //Question 1: Create an array posts with social media post objects:

    let posts = [
        {post1 : username :"tech_guru", content:"Learning JavaScript!", likes:150},
        {post2 : username:"code_ninja", content:"Arrays are awesome", likes:200},
    ];
    console.log(posts[0].content); //"Learning JavaScript!"
    console.log(posts[1].likes); // 200
    posts.likes[0] = 175;
    console.log(posts[0].likes); // 175

  //  Question 2: Create an array courses containing:
    let courses = [
        {course1 : name:"JavaScript", duration:40, instructor:"John"},
        {course2 : name:"React", duration:30, nstructor:"Mike"},
    ]
    console.log(courses[1].instructor); // "Mike"
    console.log(courses[0].duration); // 40
    courses.duration[1] = 32;
    console.log(courses.name[1]); // 32
    console.log(courses.name[0]); //"JavaScript"

    // Section 6: Math Object Basics 
    // Question 1: Use the Math object to:
    console.log(Math.PI); // 3.14159...
    console.log(Math.pow(2,5)); // 32
    console.log(Math.absolte(-25)); // 25
    console.log(Math);pow(2,5);absolute(-25);

    //Question 2: Use Math methods to:
 console.log(Math.floor(7.8)); // 7
 console.log(Math.ceil(7.2)); // 8
 console.log(Math.pow(3,4)); // 81
 console.log(absolute(-100)); // 100
 console.log(Math);

 //Section 7: Math.random() Basics
 //Question 1: Generate a random integer from 1 to 10 step by step:
 let step1 = Math.random(); // generates a random decimal between 0 and 1
 let step2 = step1 * 10; // scales it to between 0 and 10
 let step3 = Math.floor(step2); // rounds down to nearest integer
 let randomInt = step3 + 1; // shifts range to 1-10
 console.log(randomInt); // outputs a random integer between 1 and 10

 // Question 2: Generate random integers using the one-line formula:
 //Generate a random number from 1 to 10
    let randomNum1to10 = Math.floor(Math.random() * 10) + 1;                
     randomnum1to10 = Math.floor(Math.random() * 10) + 1;
     randomnum1to10 = Math.floor(Math.random() * 10) + 1;
    console.log(randomNum1to10); // outputs a random integer between 1 a
    
    // Section 9: Random Integers in Different Ranges to 10
    //Question 1: Generate and print:
    //A random integer from 1 to 100
    let randomint1to100 = Math.floor(Math.random() * 100) + 1;

    //A random integer from 1 to 6 (like a dice)
    let randomint1to6 = Math.floor(Math.random() * 6) + 1; // A random integer from 1 to 6
   
    //A random integer from 1 to 5 like a star rating
    let randomint1to5 = Math.floor(Math.random() * 5) + 1; // A random integer from 1 to 5
   
    console.log(randomint1to100);   
    console.log(randomint1to6);
    console.log(randomint1to5);

    //Question 2: Generate random numbers for:
    //A dice roll (1 to 6)
    let diceRoll = Math.floor(Math.random() * 6) + 1;
    console.log(diceRoll);  

    // a random month (1 to 12)
    let randomMonth = Math.floor(Math.random() * 12) + 1;
    console.log(randomMonth);

    // a random age between 18 to 25
    let randomAge = Math.floor(Math.random() * (25 - 18 +1)) + 18;
    console.log(randomAge);

    // Section 10: Random Formula Practice
//Question 1: Use the formula Math.floor(Math.random() * (max - min + 1)) + min to generate:
// a random number from 5 to 10
let random5to10 = Math.floor(Math.random() * (10 - 5 + 1)) + 5;
console.log(random5to10); // outputs a random integer between 5 and 10

// a random number from 50 to 100 
let random50to100 = Math.floor(Math.random() * (100 - 50 + 1)) + 50;
console.log(random50to100); // outputs a random integer between 50 and 100

// a random number from 1 to 1000
let randomnum1to1000 = Mathfloor(Math.random() * (1000 - 1 + 1)) + 1;
console.log(randomnum1to1000); // outputs a random integer between 1 and 1000       

//Question 2: Generate random numbers for practical scenarios:
//Random score from 0 to 100 (exam score)
let randomScore = Math.floor(Math.random() * (100 - 0 + 1)) + 0;
console.log(randomScore); // outputs a random integer between 0 and 100     

// Random temperature from -10 to 40 degrees Celsius
let randomTemperature = Math.floor(Math.random() * (40 - (-10) + 1)) + (-10);
console.log(randomTemperature); // outputs a random integer between -10 and 40      

//random price from 100 to 500 (product price)
let randomPrice = Math.floor(Math.random() * (500 - 100 + 1)) + 100;
console.log(randomPrice); // outputs a random integer between 100 and 500   
console.log(num5); // -10 to 10



