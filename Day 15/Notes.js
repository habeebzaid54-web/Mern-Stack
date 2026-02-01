//Day 15 How JavaScript Executes Code
//The Two Components Inside Every Execution Context
//1. Memory Component (Variable Environment)
//2. Code Component (Thread of Execution)

//The Two Phases of Code Execution
//Phase 1: Memory Creation Phase (The Setup)
// example 
var n = 2;
function square(num){
    var ans = num * num;
    return ans;
}
var square2 = square(n);
var square2 = square(4);

//During Phase 1 (Memory Creation):
/*n → undefined
square → {...entire function code...}
square2 → undefined
square4 → undefined
*/

/*Phase 2: Code Execution Phase (The Action)
Now JavaScript runs through the code again, this time actually executing it line by line and updating the values:

Line 1: var n = 2;
The value of n in memory changes from undefined to 2

Line 2-5: Function definition
Already stored in Phase 1, so nothing happens here

Line 6: var square2 = square(n);

This is where it gets interesting! When a function is invoked (called), JavaScript creates a brand new
Execution Context just for that function call
*/

/*
This new Execution Context is like a mini-box created inside the Global Execution Context. This mini-box also
goes through the same two phases:

Phase 1 for square(n) function:
num → undefined
ans → undefined

Phase 2 for square(n) function:
num gets the value 2 (passed as argument)
ans is calculated: 2 * 2 = 4

return ans sends 4 back to the Global Context
The function execution context is deleted/destroyed
Back in Global Context:
square2 now gets the value 4
Line 7: var square4 = square(4);
The same process repeats: new execution context is created
num → 4
ans → 16
Returns 16 to Global Context
Function execution context is destroyed
square4 gets the value 16
*/

/*
The Call Stack: Managing Multiple Execution Contexts
Since JavaScript is single-threaded and can only execute one thing at a time, how does it keep track of all these
different execution contexts (Global, function calls, nested functions, etc.)? The answer is: The Call Stack.
What is the Call Stack?
The Call Stack is a data structure that JavaScript uses to manage execution contexts. It follows the LIFO (Last
In, First Out) principle.
LIFO Principle Explained
Imagine stacking plates one on top of another:
You can only add a new plate on top of the stack
You can only remove the top plate
You cannot remove a plate from the middle or bottom without first removing all plates above it
The same principle applies to the Call Stack:
New execution contexts are pushed onto the top of the stack
Only the topmost execution context is currently executing
When a function finishes, its context is popped (removed) from the stack
*/

//Call Stack Walkthrough with Example
var  n = 2;
function square(num){
    var ans = num * num;
    return ans;
}
var square2 = square(n);
var square4 = square(4);

//Step 1: Program Starts
//Call Stack:[GEC] ← Global Execution Context (bottom of stack)
//The Global Execution Context is pushed onto the stack.

//Step 2: Line 6 - square(n) is called
//Call Stack:[E1 - square(n)] ← Currently executing[GEC]
//A new execution context (E1) for square(n) is pushed on top.

//Step 3: square(n) completes and returns 4
//Call Stack:[GEC] ← Back to executing global code
//E1 is popped off the stack. Control returns to Global Context.

//Step 4: Line 7 - square(4) is called
//Call Stack:[E2 - square(4)] ← Currently executing[GEC]
//A new execution context (E2) for square(4) is pushed on top.

//Step 5: square(4) completes and returns 16
//Call Stack:[GEC]
//E2 is popped off the stack.

//Step 6: Program ends
//Call Stack:[empty]
//Finally, the Global Execution Context is popped off, and the stack becomes empty.

/*
Seeing It in Action: Chrome DevTools
You can actually visualize the Call Stack in real-time using Chrome's Developer Tools:
1. Open your HTML file with the JavaScript code in Chrome
2. Press F12 or right-click and select "Inspect"
3. Go to the Sources tab
4. Click on your JavaScript file
5. Click on a line number to add a breakpoint (a blue marker appears)
6. Refresh the page
7. The code execution will pause at your breakpoint
8. Look at the right panel - you'll see a section called "Call Stack"
*/ 