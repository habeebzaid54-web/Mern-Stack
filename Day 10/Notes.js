// java script Day 10  The Document Object Model (DOM)
//1. DOM : The DOM (Document Object Model) is JavaScript's way of seeing and interacting with your HTML page.Think of it as a bridge that connects your HTML code to JavaScript.

//The DOM makes your webpage interactive and dynamic!
console. log (document);  // Shows your entire HTML page

//2. The document Object The document object is your entry point to the DOM. It represents the entire webpage and gives you access toeverything on it.

//Two Ways to Inspect the Document:
// Method 1: See it as HTML
//console.log(document);

//Method 2: See it as a JavaScript object
console.dir(document);

//3. Selecting Elements by ID
//Syntax:
document.getElementById("id_name");

//Example 1: Select the Main Image
let mainImage = document.getElementById("mainImg");
console.log(mainImage);
// Output: <img src="..." id="mainImg">

// example 2 : Select the Heading
let heading = document.getElementById("heading1");
console.log(heading);
// Output: <h1 id="heading1">The Solar System</h1>

//example 3 : Check if Element Exists
let element = document.getElementById("noneexistent");
console.log(element);
//Output: null (element doesn't exist)

//4. Selecting Elements by Class Name
//syntax
//document.getElementByIdClassName("class_name");

//Example 1: Select All Small Images
{
let oldImages = document.getElementsByClassName("oldImg");
console.log(oldImages);
//Output: HTMLCollection(3) [img.oldImg, img.oldImg, img.oldImg]
console.log(oldImages.length); // 3
}
//Example 2: Access Individual Elements
let oldImages = document.getElementsByClassName("oldImg");
console.log(oldImages[0]); //First image
console.log(oldImages[1]); // Second image
console.log(oldImages[2]); // Third image

{
//Example 3: Loop Through the Collection
let oldImages = document.getElementsByClassName("oldImg");
for (let i = 0; i < oldImages.length; i++){
    console.log(oldImages[i]);
}
//Prints each image one by one
}

//Example 4: Select Box Links
let boxLinks = document.getElementsByClassName("boxLink");
console.log(boxLinks);
// Output: HTMLCollection of all elements with class "boxLink"

//5. Selecting Elements by Tag Name
//Syntax:
//document.getElementsByTagName("tag_name");

//Example 1: Select All Paragraphs
{
let paragraphs = document.getElementsByTagName("p");
console.log(paragraphs);
//Output: HTMLCollection(2) - both paragraph elements
}
//Example 2: Count Elements

let paragraphs = document.getElementsByTagName("p");
console.log(paragraphs.length); //2

//Example 3: Select All Links
let allLinks = document.getElementsByTagName("a");
console.log(allLinks);
// Output: HTMLCollection of all <a> tags on the page
console.log(allLinks.length); //Total number of links

//Example 4: Select All Images
let allImages = document.getElementsByTagName("img");
console.log(allImages);
// Output: HTMLCollection(4) - includes mainImg and 3 oldImg

// 6. Query Selectors (The Modern Way!)
//Two Methods:
// querySelector() - Returns the first matching element
//querySelectorAll() - Returns all matching elements (NodeList)

//Syntax Rules:
//Use # for IDs: #mainImg
// use . for classes : .oldImg
// use tag names directly : p, h1, div

//Example 1: Select by ID
{
let heading = document.querySelector("#heading1");
console.log(heading)
//Output: <h1 id="heading1">The Solar System</h1>
}

//Example 2: Select by Class (First Match Only)
let firstOldImage = document.querySelector(".oldImg");
console.log(firstOldImage);
// Output: Only the FIRST image with class "oldImg"


//Example 3: Select All Elements with querySelectorAll

let allOldImages = document.querySelector(".oldImg");
console.log(allOldImages);
// Output: NodeList(3) - all three images

// Example 4: Select by Tag
let firstParagraph = document.querySelector("p")
console.log(firstParagraph)
//  Output: The first <p> element

//Example 5: Complex Selectors (Links Inside a Specific Div)
{
let boxLinks = document.querySelectorAll(".box a");
console.log(boxLinks);
//Output: NodeList of all <a> tags INSIDE the .box div
}

//Reading and Changing Content
// 8. innerText
// Example 1: Get Visible Text
let para = document.querySelector("#description");
console.log(para.innerText);
//Output: "The Solar System formed from a dense region..."
// (Clean, formatted text)

//Example 2: Change Heading Text
{
let heading = document.querySelector("#heading1");
heading.innerText = "Our Amazing Solar System";
// The heading on the page changes immediately!
}

//Example 3: Get Text from Multiple Elements
let firstpara = document.querySelector("p");
console.log(firstpara.innerText);
//Output: Clean paragraph text without HTML tags

// 9. textContent
//Example 1: Get All Text Content
{
let para = document.querySelector("#description");
console.log(para.textContent);
//Output: All text including any hidden elements and spacing
}

//Example 2: Change Text Content
{
let heading = document.querySelector("h1");
heading.textContent = "Welcome to Space!";
// Updates the heading
}
 
// Example 3: Compare with innerText
{
let element = document.querySelector("#description");
console.log(element.innerText); //Formatted, visible only
console.log(element.textContent); // Raw, includes everything
}

// 10. innerHTML

//Example 1: See the HTML Structure
{
let para = document.querySelector("p");
console.log(para.innerHTML);
//Output: "<b>The Solar System</b> is the gravitationally 
// bound system of the <a href='...'>Sun</a>..."
}

//Example 2: Add HTML Tags
{
let heading = document.querySelector("#heading1");
heading.innerHTML =   "<u>The Solar System</u>"
"<u>The Solar System</u>";
//  The heading is now underlined!
}

// Example 3: Add Complex HTML
{
let heading = document.querySelector("h1");
heading.innerHTML = "The <span style='color: gold;'>Solar</span> System"
//  "Solar" will be displayed in gold color
}

//Example 4: Read Links from Paragraph
{
let para = document.querySelector("p");
console.log(para.innerHTML);
//  You can see all the <a> tags with their href attributes
};

// practice Exercises 
// Exercise 1 : Selection practice
// 1. Select the main image by its ID
{
let mainImage = document.getElementById("mainImg");
console.log(mainImage);
}

//2. Select all images with class "oldImg"
{
let oldImages = document.getElementsByClassName("oldImg");
console.log(oldImages);
}

//3. Select all paragraph elements
{
let paragraphs = document.getElementsByTagName("p");
console.log(paragraphs);
}

//4.Select the description paragraph using querySelector

let tagWithId = document.querySelector("#description");
  console.log(tagWithId);

  //5. Select all links inside the .box div
  {
  let boxLinks = document.getElementsByClassName("boxLink");
  console.log(boxLinks);
  }

  //Exercise 2: Content Manipulation
   // 1. Get the text of the main heading
   //2. Change the heading to "Exploring Our Solar System"
   {
   let heading = document.querySelector("h1");
heading.textContent = "Exploring Our Solar System";
// Updates the heading
   }

   //3. Get the innerHTML of the first paragraph
   {
   let firstpara = document.querySelector("p");
console.log(firstpara.innerHTML);
   }

   //4. Change the first h2 to include a star emoji ⭐
{
   let firstH2 = document.querySelector("h2");
   firstH2.textContent = "⭐ " + firstH2.content;
}


//5. Log the innerText of the description paragraph
let description = document.querySelector("#description");
console.log(description.innerText);

