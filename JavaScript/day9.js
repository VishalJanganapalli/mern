// 1. JavaScript Events 
// An event is an action that happens in the browser, usually because of a user interaction.

// oncLick : The onclick event executes JavaScript when a user clicks an element.
// onchange : The onchange event executes when the value of an input or select element changes and the change is committed.
// oninput : The oninput event executes immediately whenever the user changes the input value.
// onkeypress : The onkeypress event was used when a user pressed a character-producing key.
// onkeyup : The onkeyup event executes when the user releases a keyboard key.
// onkeydown : The onkeydown event executes when a keyboard key is pressed down.

// 2. What is an Event Handler?
// An event handler is a JavaScript function that executes when a particular event occurs.
{/* <button onclick="sayHello()">Click Me</button>
<script>
    function sayHello() {
        alert("Hello World!");
    }
</script> */}

// 3. What is an Event Listener?
// An event listener is a mechanism that waits for a particular event to happen on an element and executes a callback function when that event occurs.
// we use addEventListener() to register an event listener.

{/* <button id="btn">Click Me</button>
<script>
    const button = document.getElementById("btn");
    button.addEventListener("click", function() {
        alert("Button clicked!");
    });
</script> */}

// const btn = document.querySelector(".btn")
// btn.addEventListener("click",()=>{
//     console.log("CLICK EVENT TRIGGERED")
// })

// btn.addEventListener("click", ()=>{
//     console.log("2nd Click Evevnt")
// })

function checking(){
    console.log("TRIIGER EVEMT")
}


// Here:
// addEventListener() registers an event listener.
// "click" is the event type.
// function() is the callback function (event handler).
// When the button is clicked, the callback function executes.


// Difference Between Event Listener and Event Handler
// Event Listener                                        // Event Handler
// Listens for an event.                                 // Contains the code that responds to an event.
// Registered using addEventListener().                  // Can be assigned using onclick, onchange, etc.
// Can attach multiple listeners to the same event.      // An event-handler property can hold only one handler at a time.


//========================================================================================================
// JavaScript Form Validation - Example page
//========================================================================================================


// 4. Debouncing
// Debouncing means delaying the execution of a function until the user stops performing an action
// for a specified amount of time.

// JavaScript - 10
// timer(0.5 - 1 sec) - typing


// 5. Throttling
// Throttling means allowing a function to execute at most once within a specified time interval, 
// even if the event happens repeatedly.


// 6.Local Storage
// Local Storage is a browser storage mechanism that allows us to save data permanently (until it is manually cleared or removed by code).
// localStorage.setItem()
// localStorage.getItem()
// localStorage.removeItem()
// localStorage.clear()


// 7. Session Storage
// Session Storage is similar to Local Storage, but the data is available only for the lifetime of that browser tab's page session.
// sessionStorage.setItem()
// sessionStorage.getItem()
// sessionStorage.removeItem()
// sessionStorage.clear()


// ES6 Topics
// ES6 stands for ECMAScript 2015. It introduced many modern JavaScript features that make code easier to write and maintain.
// let, const, arrow function

// Spread Operator (...)
// The spread operator expands an array or object into individual elements or properties.
// use cases : Copying arrays, Merging arrays, Merging objects.

// let set1 = [1,2,3]
// let set2 = [4,5,...set1, 7,8]
// console.log(set2)

// Rest Operator (...)
// The rest operator collects multiple values into a single array or object.
// use cases : It is used to collect the remaining values

// function sum(a,b, ...rest){
//     console.log(a+b)
//     console.log(...rest)
// }

// sum(10,20,30,40,50)

// Optional Chaining (?.)
// Optional chaining allows us to safely access nested object properties without getting an error 
// if an intermediate value is null or undefined.
// let user = {
//   name: "Rahul"
// };
// console.log(user?.address?.city);


// setInterval()
// setInterval() executes a function repeatedly after a specified time interval until it is stopped.

// setTimeout()
// setTimeout() executes a function once after a specified delay.

// clearTimeout and clearInterval
// page1(setInterval - timer), page2






// Array methods
// Es6 concepts
// conditional statements - turnury opertaor (operator)
// functions - (arrow function)

