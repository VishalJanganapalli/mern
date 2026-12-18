// Callback Function : 
// A callback function is a function that is passed as an argument to another function and is executed inside that function.
// function greet(name) {
//     console.log("Hello " + name);
// }
// function display(callback) {
//     callback("VISHAL");
// }
// display(greet);

// 2. Higher-Order Function (HOF)
// A Higher-Order Function is a function that does at least one of the following:
// Accepts another function as an argument.
// Returns another function.
// Common Higher-Order Functions in JavaScript - map, filter, forEach


// Asynchronous
// An asynchronous operation is an operation that starts a task and allows the program to continue
// doing other work without waiting for that task to finish.

// 1. Synchronous operation
// A synchronous operation executes tasks one after another.
// The next task waits until the current task is completed.
// It blocks further execution.

// Example:
// Imagine you are at a restaurant.
// You place an order.
// You wait until the food is prepared.
// Only after receiving your food do you proceed with your next activity.


// Asynchronous operation
// An asynchronous operation allows a task to run without making the program wait for it to complete.
// The program can continue executing other tasks.
// The result can be handled when the operation finishes.
// It improves responsiveness and efficiency.

// Example:
// Imagine you are at a restaurant.
// You place your food order.
// You receive an order number.
// While the food is being prepared, you check your phone or talk to a friend.
// When the food is ready, you collect it.


// When do we use asynchronous operations?
// Common examples include:
// Calling APIs to fetch data from a server.
// Reading files.
// Database operations.
// Sending emails.
// Uploading or downloading files.
// Performing network requests.


// What is an Event Loop?
// The Event Loop is a mechanism in JavaScript that manages the execution of synchronous and asynchronous operations.
// Its main responsibility is to check whether the Call Stack is empty and 
// then move waiting callbacks into the Call Stack for execution.

// To handle these asynchronous operations we have 3 ways : 
// Callbacks, Promises, Async Await 

// console.log("HELLO")
// setTimeout(()=>{
//     console.log("INSIDE TIMEOUT")
// },3000)
// console.log("HIII")

// Promises
// A Promise is a JavaScript object that represents the eventual completion or failure of an asynchronous operation.
// In simple words, a Promise is used to handle operations that take some time to complete.
// Examples:
// Fetching data from an API.
// Reading files.
// Sending data to a server.
// Database operations.

// thes promises have 3 states : Pending, Resolved, Rejects
// these promises have 2 methods : .then(), .catch()

// let promise = new Promise(function(resolve, reject) {

//     let success = true;

//     if (success) {
//         resolve("Task completed");
//     } else {
//         reject("Task failed");
//     }

// });


let msg = new Promise((res, rej) => {
    let success = false

    if (success) {
        res("Task completed");
    } else {
        rej("Task failed");
    }

})

msg.then((res) => {
    console.log(res)
}).catch((err) => {
    console.log(err)
})





// Explanation
// new Promise() creates a Promise.
// resolve() indicates successful completion.
// reject() indicates failure.
// success is a condition used in this example.

// Promise Methods – then() and catch()

// promise
//     .then(function(result) {
//         console.log(result);
//     })
//     .catch(function(error) {
//         console.log(error);
//     });


// Error Handling – try and catch
// try and catch are JavaScript error-handling keywords used to handle runtime errors
// without stopping the entire program unexpectedly.
// try: Contains the code that might generate an error.
// catch: Executes when an error occurs inside the try block.



// try {
//    loading(true)
//    error("")
//     // Code that may produce an error
// } catch(error) {
//     // Handle the error
// }finally{
//  loading(false)
// }


// callbacks - nested callback  - callback hell
// promises
// async await

// let promise = new Promise((resolve, reject) => {

// })

// promise.then(()=>{
//     two()
// }).then(()=>{
//     three()
// }).then(()=>{
//     four()
// }).catch(()=>{

// })

// const sum = async () => {
//     try {
//         await one()
//         await two()
//         await thrid()
//         await fourth()
//     } catch (error) {
//         console.log(error)
//     }
// }


// async function multiply() {

// }


// Async and Await
// These are modern JavaScript features used to handle asynchronous operations more easily.
// They are built on top of Promises.

// -----------------------------------------------------------------------------------
// The async keyword is used before a function to make that function return a Promise.
// async function greet() {
//     return "Hello JavaScript";
// }

// greet().then(function(result) {
//     console.log(result);
// });

// async makes the function return a Promise.
// The returned string is automatically wrapped in a fulfilled Promise.
// .then() handles the result.
// -------------------------------------------------------------------------------------

// The await keyword is used inside an async function to wait for a Promise to settle.
// If the Promise fulfills, await returns its resolved value.
// If it rejects, await throws the rejection reason as an exception.



// CALLBACK Meaning : Function passed to another function.
// Purpose : Execute a function later.

// HIGHER-ORDER FUNCTION Meaning : Accepts or returns another function.
// Purpose : Work with functions.

// PROMISE Meaning : Object representing an asynchronous result.
// Purpose : Handle asynchronous operations.

// then() Meaning : Promise method.
// Purpose : Handle successful results.

// catch() – PROMISE Meaning : Promise method.
// Purpose : Handle rejected Promises.

// try Meaning : Error-handling block.
// Purpose : Execute risky code.

// catch – try/catch Meaning : Error-handling block.
// Purpose : Handle thrown errors.

// async Meaning : Function keyword.
// Purpose : Make a function return a Promise.

// await Meaning : Keyword.
// Purpose : Wait for a Promise to settle.

