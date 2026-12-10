// What are functions - A function is a reusable block of code that performs a specific task.
//    - A function is a set of statemenets used to perfrom a task
// Function syntax
// Function without parameters, with parameters, with default parameters, with return statement
// Function declaration and function expression
// Types of functions - normal function, arrow function, anonymous function, IIFE, 
//                      callback function, higher order function 


// function msg() {       //Parameters - while creating a function
//     console.log("HELLO")
// }
// msg()   //Arguments - while calling a function

// function sum(a, b, c = 0) {
//     console.log(a + b + c)
// }
// sum(10, 20, 10)

// function register(name, email, password, mobile = 0) {

// }


// function userRegister(userdata) {
//     return userdata;
//     console.log("HIII")
// }

// let result = userRegister({ name: "VISHAL", place: "HYD", pincode: 500073 })
// console.log(result)


// function sum(a, b) {
//     return a * a + b * b
// }

// let result2 = sum(10, 20)
// console.log(result2)


// Function Declaration = its like a creating a function. 
// Function Expression = assinging a fnction to a varaible.

// let squareRoot = function (a) {
//     console.log(a * a)
// }
// squareRoot(20)


// ES6 (ECMA Script 6 - 2015) Concepts : 

// const greeting = () => {
//     console.log("HELLOO")
// }
// greeting()

// arrow function syntax
// const multiply = (a,b,c)=>{
//     return a*b*c
// }

// shortand syntax of arrow function
// const multiply = (a, b, c) => a * b * c

// let res = multiply(10, 20, 30)
// console.log(res)

// arrow syntax(=>), simplified syntax, no need of function keyword 


// IIFE - Immediately Invoked Function Expression
// it executes as soon as it is created.


// (function getData() {
//     console.log("PRODUCTS DATA RECEIVED")
// })()

// let prodData = (function () {
//     console.log("DATA RECIEVED")
// })()

// (()=>{
//     console.log("THIS IS IIFE with Arrow Function")
// })()

// ((a,b)=>{
//    console.log(a+b)
// })(22,44)



// Callback function - when you pass a function inside another funtion as an argument 
//                     is knwon as call back function

// Higher Order function - when a funtion takes one or more functions as it arguments is known as HOF

function first(callback1, callback2) {
    let result = callback1()
    console.log(result)
    console.log("FIRST")
    callback2()
}

// callback function 
function second() {
    return "SECOND"
}

function thrid(){
    console.log("HELLO THI IS 3rd Function")
}

// higher order (first)
first(second, thrid)


// CALLBACK HELL
// ASYNCHRONOUS OPERATIONS : promises, async await, try catch



















