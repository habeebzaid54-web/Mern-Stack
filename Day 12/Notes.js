// Day 12 Dom Events
// 1. . Introduction to DOM Events
//User actions: clicking, typing, scrolling, hovering
//Browser actions: page loaded, image finished loading

//2. Event Listeners with addEventListener
// syntax 
//element.addEventListener(eventType,callbackFunction);
// example 1 Basic Button Click
{
/*let btn = document.querySelector("button");

btn.addEventListener("click",function(){
    console.log("Button was clicked!");
    alert("you clicked me!");
});
*/}
//example 2 Multiple Listeners on Same Element 

/*let button = document.querySelector("#myBtn");

// first listener 
button.addEventLitsener("click",function(){
    console.log("First action");
});

//Second listener (doesn't overwrite the first!)
button.addEventListener("click",function(){
    console.log("Second action");
}); 
*/
//Example 3: Paragraph Click Counter
let para = document.querySelector("p");
let count = 0;

para.addEventListener("click",function(){
    count ++;
    para.innerText = `you clicked me ${count} times!`;
});

//3. Mouse & Pointer Events
//Example 1: Hover Color Change
/*let box = document.querySelector(".box");

box.addEventListener("mouseenter",function(){
    box.style.backgroundcolor = "yellow";
    console.log("Mouse entered!");
});

box.addEventListener("mouseleave",function(){
    box.style.backgroundcolor = "white";
    console.log("Mouse left!");
});
*/
//Example 2: Click to Toggle Visibility
let hideBtn = document.querySelector("#hideBtn");
let content = document.querySelector("#content");
hideBtn.addEventListener("click", function() {
 if (content.style.display === "none") {
 content.style.display = "block";
 hideBtn.innerText = "Hide";
 } else {
 content.style.display = "none";
 hideBtn.innerText = "Show";
 }
});

//Example 3: Double Click to Edit
/*let heading = document.querySelector("h1");
heading.addEventListener("dblclick", function() {
 heading.innerHTML = "You double-clicked me!";
 heading.style.color = "red";
});*/

//Example 4: Interactive Card Hover
let card = document.querySelector(".card");
card.addEventListener("mouseenter", function() {
 card.style.transform = "scale(1.1)";
 card.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
});
card.addEventListener("mouseleave", function() {
 card.style.transform = "scale(1)";
 card.style.boxShadow = "0 2px 5px rgba(0,0,0,0.1)";
});

//4. The this Keyword in Event Listeners
//Example 1: Universal Color Changer
let h1 = document.querySelector("h1");
let h2 = document.querySelector("h2");
let button = document.querySelector("button");

function changeColor() {
 this.style.backgroundColor = "lightblue";
 console.log(this.innerText + " was clicked!");
}

// Same function works for all three!
h1.addEventListener("click", changeColor);
h2.addEventListener("click", changeColor);
button.addEventListener("click", changeColor);

//Example 2: Toggle Class on Click
let boxes = document.querySelectorAll(".box");
function toggleActive() {
 this.classList.toggle("active");
}
// Apply to all boxes
for (let box of boxes) {
 box.addEventListener("click", toggleActive);
}

//Example 3: Delete Button
let deleteButtons = document.querySelectorAll(".delete-btn");
function removeItem() {
 this.parentElement.remove(); // Remove the parent div
 console.log("Item deleted!");
}
for (let btn of deleteButtons) {
 btn.addEventListener("click", removeItem);
}

//Example 4: Highlight on Hover (Multiple Elements)
let menuItems = document.querySelectorAll(".menu-item");
function highlight() {
 // Remove highlight from all items first
 for (let item of menuItems) {
 item.style.fontWeight = "normal";
 }
 // Highlight only the clicked one
 this.style.fontWeight = "bold";
}
for (let item of menuItems) {
 item.addEventListener("click", highlight);
}

//5. Keyboard Events
//Example 1: Display Typed Character
let input = document.querySelector("input");
input.addEventListener("keydown", function(event) {
 console.log("Key:", event.key);
 console.log("Code:", event.code);
});