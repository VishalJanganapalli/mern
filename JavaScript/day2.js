// Operators - Operators are the symbols which are used to perform an action between the values(operands) - // DYNAMIC VALUES
// values are called as operands
// symbol is called as operator

// Arthemetical opeartors - (+  -  *  /  %  **(power)) - BODMAS
// let a = 3
// let b = 3

// this method collects the info in the form of String
// let a = Number(prompt("ENTER A VALUE"))
// let b = Number(prompt("ENTER B VALUE"))

// console.log(a+b)

// string + string = string
// number + string = string
// number + number = number

// console.log(a ** b)

// ============================================================================

// Assignment operator - (=  +=  -=  *=  /=  %=  **=)
// let num = 10 //assignment

// num = num + 10   //full form
// num+=10  //shortand syntx

// ============================================================================

// Comparision operators  - (==  ===  !=  !==  >  <  >=  <=)   -   (returns a boolean)

// let age1 = 20
// let age2 = "20"

// console.log(age1 == age2)   //normal comparison
// it compares only the values

// console.log(age1 === age2)  //strictly comparison
// it compares both the numbers and also its datatype

// these two are opposite to the above two : these compares weather the values are not equals or not
// console.log(age1 != age2)  
// console.log(age1 !== age2)

// let count1 = 25
// let count2 = 27
// console.log(count1 <= count2)
// console.log(count1 >= count2)

// ============================================================================

// Logical operators      - (&&  ||  !)   -  (returns a boolean)

// let name = "VISHAL"
// let userName = prompt("ENTER USERNAME")

// let password = "Vishal@123"
// let userPassword = prompt("ENTER PASSWORD")

// console.log(name == userName && password == userPassword, "&&")
// if both is true then entire becomes true

// console.log(name == userName || password == userPassword, "||")
// if one is true entire thing is true

// let isLogin  = true
// console.log(!isLogin)

// ==================================================================

// Increment/Decrement    - (++  --) - (pre and post)

// let count = 10
// console.log(++count) //pre increment - it will increase the value immediately
// console.log(count)

// let count2 = 10
// console.log(count2++) //post increment - it will increase the value in the next step
// console.log(count2)

// let count3 = 10
// console.log(--count3) //pre decrement - it will decrease the value immediately
// console.log(count3)

// let count4 = 10
// console.log(count4--) //post decrement - it will decrease the value in the next step
// console.log(count4)

// =================================================================================

// Type of operator : it is used to check or identify the datatype of the variable


// let name = "hello"
// console.log(typeof name)

// let age = 20
// console.log(typeof age)

// let obj = {
//     name : "GANI"
// }

// let arr = [1,2,3,4]  //in the JS an array is consdered as object datatype

// console.log(typeof obj)
// console.log(typeof arr)

// function msg(){
//     console.log("HELLO")
// }
// msg()

// console.log(typeof msg)

// =============================================================================



// =============================================================================
// String methods - length, toUpperCase, toLowerCase, trim, slice, replace, includes, split

// let email = prompt("ENTER EMAIL").toLowerCase()

// trim - it will remove the spaces form the staring and ending
let username = "           VISHAL           "
console.log(username.length)
console.log(username.trim().length)


let course = "JAVASCRIPT"
// slice(startIndex, endIndex+1)
// this will not modify the original content
console.log(course.slice(0,4))
console.log(course)

let text = "HELLO WELCOME TO MERN STACK COURSE"
console.log(text.split(" ").length)



// Template Literals (`${}`) - it is used to handle the dynamic values and also to keep the multiple lined console statements
let num1 = 35
let num2 = 45
console.log("The sum of " + num1 + " and " + num2 + " = " + (num1+num2))
console.log(`The sum of ${num1} and ${num2} = ${num1+num2} `)

console.log(`this 
is
template 
lietrals`)


// Escape characters - \n, \t, \", \'
let summary = "Lorem \n\n ipsum \t\t dolor sit amet \"consectetur\" adipisicing \'elit\'. Aspernatur, sit!"
console.log(summary)
