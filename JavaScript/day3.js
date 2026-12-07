// CONDITIONAL STATEMENTS - executing a block of code based on the condition

// if
// else
// else if
// switch
// ternary

// if(condition){
//  code to execute
// }


// let age = 20
// let driverLisence = true

// if(age > 18){
//     // console.log("YOU CAN VOTE")
//     if(driverLisence){
//         console.log("YOU CAN DRIVE")
//     }else{
//         console.log("YOU NEED LISENCE")
//     }
// }else{
//     console.log("YOU ARE UNDER AGE")
// }


// Example 2 : 
// let email = "vishal@gmail.com"
// let password = "Vishal@123"

// let regesteredEmail = "vishal@gmail.com"
// let regesteredPassword = "Vishal@123"

// let accountIsActive = false

// if(email !== ""){
//    if(password !== ""){
//        if(email == regesteredEmail && password == regesteredPassword){
//         console.log("LOGIN SUCCESSFULL")
//         if(accountIsActive){
//             console.log("YOUR ACCOUNT IS ACTIVE")
//         }else{
//             console.log("ACCOUNT INACTIVE, PLEASE ACTIVATE THE ACCOUNT")
//         }
//        }else{
//         console.log("INVALID CREDETIALS")
//        }
//    }else{
//     console.log("ENTER THE PASSWORD")
//    }
// }else{
//     console.log("ENTER YOUR EMAIL")
// }


// Example 3 : 
// GOOD, AVERAGE, EXCELLENT

// let experience = 6
// let performance = "EXCELLENT"
// let salary = 50000
// let bonus = 0

// if(experience >= 5){
//     if(performance == "EXCELLENT"){
//         bonus = salary * 0.20
//     }else if(performance == "GOOD"){
//         bonus = salary * 0.10
//     }else{
//        bonus = 0
//     }
// }else{
//    if(performance == "EXCELLENT"){
//         bonus = salary * 0.10
//     }else if(performance == "GOOD"){
//         bonus = salary * 0.05
//     }else{
//        bonus = 0
//     }
// }

// console.log(salary, bonus)
// console.log(`total salary = ${salary+bonus}`)

// ====================================================================

// switch (expression) {
//     case value1:
//         Code
//         break;

//     case value2:
//         Code
//         break;

//     default:
//          Default code
// }


// let role = "ADMIN"

// switch(role){
//     case "ADMIN" : 
//     console.log("YOU ARE LOGGED IN AS ADMIN")
//     break;

//     case "MANAGER" : 
//     console.log("YOU ARE LOGGED IN AS MANAGER")
//     break;

//     case "USER" : 
//     console.log("YOU ARE LOGGED IN AS USER")
//     break;

//     default:
//         console.log("PLEASE LOGIN")
// }


// ========================================================================

// ternury Operator : 

// let isLogin = true
// if (isLogin) {
//     console.log("WELCOME")
// } else {
//     console.log("PLEASE LOGIN")
// }
// console.log(isLogin ? "WELCOME BACK" : "PLEASE LOGIN")
// condition ? true : false


// let marks = 91
// condition ? true : condition ? true : conditon ? true : false
// console.log(marks > 90 ? "A GRADE" : marks > 70 ? "B GRADE" : marks >= 50 ? "C GRADE " : "FAIL")


// =================================================================================================



// ========================================= NEXT DAY ==============================================

// Basic Array Methods :

// Accessing elements from array
// Adding elements into an array (push, unshift, splice)
// updating elements in an array (arr[index] = value, splice)
// deleting elements in an array (pop, shift, splice, delete arr[index])

// push() – Add to end
// pop() – Remove from end
// unshift() – Add to beginning
// shift() – Remove from beginning

// slice() – Copy part of array (non-mutating)
// splice() – Add/remove elements in place (mutating)
// concat() – Merge arrays (non-mutating)

// reverse() – Reverse array (mutating)
// sort() – Sort elements (mutating) - (this is for string) - (number - a-b or b-a)
// join() – Convert array to string
// flat() – Flatten nested arrays

// indexOf() – First index of value     -  ("SEARCHVALUE", "STARTINDEX")
// lastIndexOf() – Last index of value  -  ("SEARCHVALUE", "STARTINDEX")
// includes() – Returns true/false

// spread opertor
// find
// findIndex
// some
// every

// forEach
// map
// filter
// reduce



// let numberArray = [1,2,3,4,5,6,7,8,9,22,33,54,66,775]

// accessing - we need to use index number (index starts from 0)
// console.log(numberArray.length-1, "INDEX VALUE")
// console.log(numberArray[numberArray.length-1])

// let fruits = ["MANGO", "GRAPES", "BANANA", "KIWI", "WATERMELON", "MUSKMELON"]

// fruits.push("APPLE")
// console.log(fruits, "PUSH METHODS")

// fruits.pop()
// console.log(fruits, "POP METHOD")

// fruits.unshift("APPLE")
// console.log(fruits, "UNSHIFT")

// fruits.shift()
// console.log(fruits, "SHIFT")

// numberArray[13] = "HIIIII"
// console.log(numberArray)


let fruits = ["MANGO", "GRAPES", "BANANA", "KIWI", "WATERMELON", "MUSKMELON"]

console.log(fruits.includes("GRAPES"), "INLCUDES METHOD")

// console.log(fruits.slice(0,3))

// splice(startIndex, deleteCount, replceElements)  //it will modify the main array - // add, delete, replace
// let newItems = fruits.splice(0,4)
// console.log(newItems)

// fruits.splice(3,0,"PINEAPPLE", "GUAVA")
// console.log(fruits)

// let setA = [1,2,3]
// let setB = [4,5,6, "HIII", {name: "VISHAL"}]

// let newDataa = [...setA,...setA, ...setB ]
// console.log(newDataa)

// let newOne = setA.concat(setB)
// console.log(newOne)

// console.log(fruits.reverse())

// let msg = [1,2,3,4,65,71,21,25]

// let newData = msg.sort((a,b)=>a-b)
// console.log(newData)

// console.log(fruits)
// console.log(fruits.sort()) //string - accending order
// console.log(fruits.join(" --- ")) 

// let arr = [1,2,3,4,[5,6,7,[8,9,[10]]]]
// console.log(arr.flat(10))

// let numberArray = [1,22,3,4,5,6,7,8,9,22,33,54,66,775]
// console.log(numberArray.indexOf(22, 7))

