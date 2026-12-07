// Loops - A loop is used to execute a block of code multiple times until a condition becomes false.

// for loop
// for (initialization; condition; increment) {
// code to run repeatedly
// }

// while loop

// while(condition){
//    code
// }

// let i = 0
// while (i <= 10) {
//     console.log(i)
//     i++
// }

// let fruits = ["MANGO", "APPLE", "BANANA", "KIWI", "ORANGE"]
// let i = 0

// while(i < fruits.length){
//      console.log(fruits[i])
//      i++
// }

// let numbers = [10, 22, 343, 54, 76, 99, 68, 70]
// let i = 0
// let even = []

// while(i<numbers.length){
//     if(numbers[i] % 2 == 0){
//         console.log(numbers[i], "EVEN")
//         even.push(numbers[i])
//     }else{
//         console.log(numbers[i], "ODD")
//     }
//     i++
// }
// console.log(even)


// do while loop
// do{
// // code
// }while(condition)

// let array = [10, 20, 30]
// let i = 4

// do {
//     console.log(array[i])
//     i++
// } while (i < array.length)


// ==================================================================================================

// Objects and its methods
// Creating Objects - (normal way, new method)
// Accessing Values - (dot notation and bracket notation)
// Creating Values , Updating Values
// Deleting Values
// Iterating objects (for in (keys) and for of)

// Objects are the combination of Key and Value pairs

let user = {
    name: "VISHAL",
    age: 25,
    gender: "male",
    isMarried: false,
    job: {
        companyName: "ABILIO",
        address: "MADHAPUR",
        code: {
            pincode: 500081
        },
        array: ["HI", "HELLO"]
    }
}
console.log(user)

let car = new Object()
car.name = "TATA"
car.engine = 990
car.model = "SUV"
car.price = 1299990
// console.log(car)


// updating 
// car.price = 1399990
// console.log(car)

// deleting
// delete car.price
// console.log(car)

// console.log(user.name)
// console.log(user["name"])

// let key = prompt("ENTER THE KEY")
// console.log(user[key])

// console.log(user.job.code.pincode)
// console.log(user.job.array[1])


let companyData = {
    name: "TECHU",
    place: "Madhapur",
    employeeCount: 20,
    pincode: 500081
}

for(let key in companyData){
    console.log(key)
    console.log(companyData[key])
}


let array = [10,20,30,40,50]

// for in loop - objects and arrays
for(let key in array){
    console.log(key, "INDEX" , array[key], "Values")   
}

// for of loop - strings and arrays
for (let number of array){
    console.log(number)
}

let msg = "JAVASCRIPT"
for(let m of msg){
    console.log(m)
}



