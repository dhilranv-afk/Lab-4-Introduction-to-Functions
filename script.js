/*************************************************
 Part 1: Declaring and Invoking Functions
*************************************************/

// Step 1: Declare greet function
function greet(name) {
    return "Hello " + name;
}

// Step 2: Invoke the function
let greetingMessage = greet("Ranveer");
console.log("Greet Function Output:");
console.log(greetingMessage);



/*************************************************
 Bonus: Default Greeting
*************************************************/

function greetWithDefault(name = "Guest") {
    return "Hello " + name;
}

console.log("Bonus Default Greeting:");
console.log(greetWithDefault());        // No name passed
console.log(greetWithDefault("Alex"));  // Name passed



/*************************************************
 Part 2: Parameters and Return Values
*************************************************/

// Step 3: Add two numbers
function addNumbers(num1, num2) {
    return num1 + num2;
}

// Invoke function
let sumResult = addNumbers(5, 7);
console.log("Add Numbers Output:");
console.log(sumResult);



/*************************************************
 Part 3: Function Scope
*************************************************/

// Global variable
let x = 10;

function changeValue() {
    // Local variable (same name)
    let x = 20;
    console.log("Inside function x =", x);
}

// Log before function call
console.log("Global x before function =", x);

// Call function
changeValue();

// Log after function call
console.log("Global x after function =", x);



/*************************************************
 Part 4: Closures
*************************************************/

// Step 5: Closure example
function outerFunction() {
    let count = 0;

    return function () {
        count++;
        console.log("Closure Count =", count);
    };
}

// Create closure instance
let counter = outerFunction();

// Invoke multiple times
counter();
counter();
counter();



/*************************************************
 Bonus Closure Challenge
*************************************************/

// Different closure behavior (decrement counter)
function createDownCounter() {
    let count = 10;

    return function () {
        count--;
        console.log("Down Counter =", count);
    };
}

let downCounter = createDownCounter();

downCounter();
downCounter();
downCounter();