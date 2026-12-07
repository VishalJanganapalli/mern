// var, let and const
// These are the keywords which are used to declare a variable.
// Variable is a container which holds or stored the data

// var
// var name = "VISHAL"   // assigning or declaring a variable
// console.log(name)

// // update the value - reassinging  - possible
// name = "GANI"
// console.log(name)

// var name = "JS"   // redeclaration - possible
// console.log(name)


// let
// let age = 20  //assigning

// age = 25   // reassinging is possible
// console.log(age)   

// let age = 30  //redeclaration is not possible
// console.log(age)


// const 
// const count = 100

// count = 105   //reassigning is not possible
// console.log(count)

// const count = 200   //redeclaring is not possible
// console.log(count)



// camelCases and underscores
// let firstName
// let last_name

// function get_data



// scopes - function (var) and block scoped(let and const)
// function greetings(){
//     var name = "VISHAL"
//     console.log(name)
// }
// greetings()
// console.log(name)


// if(true){
//     let age = 20
//     console.log(age)
// }
// console.log(age)



// hoisting: 
// using a variable before its declaration
// it is a javascript nehaviour where we use a variable before its declaration or being created

// console.log(name)
// var name = "VISHAL"

// console.log(name)
// let name = "VISHAL"

// console.log(name)
// const name = "VISHAL"

// greetings()
// function greetings(){
//     var name = "VISHAL"
//     console.log(name)
// }



// data types : primitive and non-primitive
// primitive : string, number, boolean, null, undefined - it can hold only one datatype
// non-primitive : object, array, function - it will handle multiple datatypes

let name = "VISHAL"
let age = 25
let isMarried = false

// null is a value which is assigned by us for future use cases
let car = null

// it will come when we dont assign any value to the variable
let msg
console.log(msg)


// object : its a set of key and value pairs
let userDeatils = {
    name: "VISHAL",
    address: {
        area: "MADHAPUR",
        state: "TELANGANA"
    },
    cars: [1, 2, 3, 4, 5]
}


// array : set of elements

let numbers = [1,2,3, "HELLOOO", true, false, [1,2,3], {name : "GANI"}]
