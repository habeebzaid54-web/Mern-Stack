// Day 08 Assignment 
// part 1 this keyword

// question 1 create a car object 

let car = {
       brand: "Toyota",
       Model:"Camry",
       Price:25000,
};
// method to display car details
/*displayInfo: function () {
    console.log(
      `Brand: ${this.brand}, Model: ${this.model}, Price: $${this.price}`
    );
  },

  // Method to apply discount
  applyDiscount: function (percentage) {
    const discountAmount = (this.price * percentage) / 100;
    this.price -= discountAmount;
    console.log(
      `New price after ${percentage}% discount: $${this.price}`
    );
  }
};

// Test the object
car.displayInfo();
car.applyDiscount(10);*/

// question 2  Student Grade Calculator

let student = {
    name : "John",
    subjects:[
        {name:"Math",marks: 85},
        {name:"English",marks: 88},
        {name:"Science",marks: 90}
    ],
    getAverage() {
        let total = 0;
        this.subjects.forEach(subject => {
            total += subject.marks;
        });     
        return total / this.subjects.length;
    },
    getGrade() {
        const avg = this.getAverage();      
        if (avg >= 90) return 'A';
        else if (avg >= 80) return 'B';
        else if (avg >= 70) return 'C';
        else if (avg >= 60) return 'D';
        else return 'F';    
    }
};  
console.log(`Average Marks: ${student.getAverage()}`);
console.log(`Grade: ${student.getGrade()}`);    

// part 2 Exception Handling (try & catch)

// question 1 safe Division function 

 function safeDivide(a, b) {
    try {
        if (b === 0){
            throw new Error("Cannot divide by zero");
        }
        return a / b;
    }
    catch (error) {
        return `Error: ${error.message}`;  
    }
}
    console.log(safeDivide(10, 2)); // Output: 5
    console.log(safeDivide(10, 0)); // Output: Error: Cannot divide by zero

    // question 2 Array Access validator

    function getElement(arr,index){
        try {
        if (index < 0) {
            throw new Error("Index cannot be negative!");
        }
        if (index >=arr.length){
            throw new Error("Index out of bounds!");
      }

    return arr[index];
  } catch (error) {
    console.error(error.message);
  }
    }

// Test cases
const numbers = [10, 20, 30, 40];

// Valid indices
console.log(getElement(numbers, 0)); // 10
console.log(getElement(numbers, 2)); // 30

// Invalid indices
console.log(getElement(numbers, -1)); // Index cannot be negative!
console.log(getElement(numbers, 4));  // Index out of bounds!


// part 3 Arrow Functions 
// question 1 Temperature Converter

// traditional functions 
//function celsiusToFahrenheit(celsius){
  //  return (celsius * 9/5) + 32;
//}

let celsiusTofahrenheit = celsius => (celsius * 9/5) + 32;
let FahrenheitTocelsius = fahrenheit => (fahrenheit - 32)*5/9;
 console.log(celsiusTofahrenheit(0));
 console.log(FahrenheitTocelsius(32));

 const celsiusToFahrenheit = celsius => (celsius * 9/5) + 32;

 const celsiusTemps = [0,10,20,30,40];

 const fahrenheitTemps = celsiusTemps.map(celsiusToFahrenheit);

 console.log(fahrenheitTemps);

 //Part 4: Timing Events (setTimeout & setInterval)
 //Question 1: Countdown Timer
 let count = 10;
   const timer = setInterval (() => {
      console.log(count)


      if (count === 0);{
        console.log("Time's up");
        clearInterval(timer); // sstop the timer
      }
      count--
    } , 1000);

    //Question 2: Text Animation
    function animatetext(text) {
        for (let i=0; i<text.length; i++){
            setTimeout(() => {
                console.log(text.slice(0, i + 1));
            }, (i + 1) * 200);
        }
    }

    animatetext("Hello");
    


 

