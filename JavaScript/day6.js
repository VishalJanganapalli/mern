
//============================================================================================

// Advanced array methods : 
// Foreach - Iteration + Display
// Map - Iterate  + returns new array by appliying the condition to all the elemenets
// Filter - Return a new array which contains elements that matches the given condition
// Reduce - It converts an array with multiple values into the single value

// find and findIndex

// SYNTAX :
// arrayName.method((element, index) => {
// code
// })

// let numberArray = [10, 20, 30, 40, 50, 60, 70, 80, 33, 54, 76, 87, 35, 67, 99]

// numberArray.forEach((number, index)=>{
//     console.log(number)
// })


let products = [
    {
        "id": 1,
        "title": "iPhone 9",
        "description": "An apple mobile which is nothing like apple",
        "price": 549,
        "discountPercentage": 12.96,
        "rating": 4.69,
        "stock": 0,
        "brand": "Apple",
        "category": "smartphones",
        "thumbnail": "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg",
        "images": [
            "https://cdn.dummyjson.com/product-images/1/1.jpg",
            "https://cdn.dummyjson.com/product-images/1/2.jpg",
            "https://cdn.dummyjson.com/product-images/1/3.jpg",
            "https://cdn.dummyjson.com/product-images/1/4.jpg",
            "https://cdn.dummyjson.com/product-images/1/thumbnail.jpg"
        ]
    },
    {
        "id": 2,
        "title": "iPhone X",
        "description": "SIM-Free, Model A19211 6.5-inch Super Retina HD display with OLED technology A12 Bionic chip with ...",
        "price": 899,
        "discountPercentage": 17.94,
        "rating": 4.44,
        "stock": 34,
        "brand": "Apple",
        "category": "smartphones",
        "thumbnail": "https://cdn.dummyjson.com/product-images/2/thumbnail.jpg",
        "images": [
            "https://cdn.dummyjson.com/product-images/2/1.jpg",
            "https://cdn.dummyjson.com/product-images/2/2.jpg",
            "https://cdn.dummyjson.com/product-images/2/3.jpg",
            "https://cdn.dummyjson.com/product-images/2/thumbnail.jpg"
        ]
    },
    {
        "id": 3,
        "title": "Samsung Universe 9",
        "description": "Samsung's new variant which goes beyond Galaxy to the Universe",
        "price": 1249,
        "discountPercentage": 15.46,
        "rating": 4.09,
        "stock": 36,
        "brand": "Samsung",
        "category": "smartphones",
        "thumbnail": "https://cdn.dummyjson.com/product-images/3/thumbnail.jpg",
        "images": [
            "https://cdn.dummyjson.com/product-images/3/1.jpg"
        ]
    },
    {
        "id": 4,
        "title": "OPPOF19",
        "description": "OPPO F19 is officially announced on April 2021.",
        "price": 280,
        "discountPercentage": 17.91,
        "rating": 4.3,
        "stock": 123,
        "brand": "OPPO",
        "category": "smartphones",
        "thumbnail": "https://cdn.dummyjson.com/product-images/4/thumbnail.jpg",
        "images": [
            "https://cdn.dummyjson.com/product-images/4/1.jpg",
            "https://cdn.dummyjson.com/product-images/4/2.jpg",
            "https://cdn.dummyjson.com/product-images/4/3.jpg",
            "https://cdn.dummyjson.com/product-images/4/4.jpg",
            "https://cdn.dummyjson.com/product-images/4/thumbnail.jpg"
        ]
    },
    {
        "id": 5,
        "title": "Huawei P30",
        "description": "Huawei’s re-badged P30 Pro New Edition was officially unveiled yesterday in Germany and now the device has made its way to the UK.",
        "price": 499,
        "discountPercentage": 10.58,
        "rating": 4.09,
        "stock": 32,
        "brand": "Huawei",
        "category": "smartphones",
        "thumbnail": "https://cdn.dummyjson.com/product-images/5/thumbnail.jpg",
        "images": [
            "https://cdn.dummyjson.com/product-images/5/1.jpg",
            "https://cdn.dummyjson.com/product-images/5/2.jpg",
            "https://cdn.dummyjson.com/product-images/5/3.jpg"
        ]
    },
    {
        "id": 6,
        "title": "MacBook Pro",
        "description": "MacBook Pro 2021 with mini-LED display may launch between September, November",
        "price": 1749,
        "discountPercentage": 11.02,
        "rating": 4.57,
        "stock": 83,
        "brand": "Apple",
        "category": "laptops",
        "thumbnail": "https://cdn.dummyjson.com/product-images/6/thumbnail.png",
        "images": [
            "https://cdn.dummyjson.com/product-images/6/1.png",
            "https://cdn.dummyjson.com/product-images/6/2.jpg",
            "https://cdn.dummyjson.com/product-images/6/3.png",
            "https://cdn.dummyjson.com/product-images/6/4.jpg"
        ]
    },
    {
        "id": 7,
        "title": "Samsung Galaxy Book",
        "description": "Samsung Galaxy Book S (2020) Laptop With Intel Lakefield Chip, 8GB of RAM Launched",
        "price": 1499,
        "discountPercentage": 4.15,
        "rating": 4.25,
        "stock": 50,
        "brand": "Samsung",
        "category": "laptops",
        "thumbnail": "https://cdn.dummyjson.com/product-images/7/thumbnail.jpg",
        "images": [
            "https://cdn.dummyjson.com/product-images/7/1.jpg",
            "https://cdn.dummyjson.com/product-images/7/2.jpg",
            "https://cdn.dummyjson.com/product-images/7/3.jpg",
            "https://cdn.dummyjson.com/product-images/7/thumbnail.jpg"
        ]
    },
    {
        "id": 8,
        "title": "Microsoft Surface Laptop 4",
        "description": "Style and speed. Stand out on HD video calls backed by Studio Mics. Capture ideas on the vibrant touchscreen.",
        "price": 1499,
        "discountPercentage": 10.23,
        "rating": 4.43,
        "stock": 68,
        "brand": "Microsoft Surface",
        "category": "laptops",
        "thumbnail": "https://cdn.dummyjson.com/product-images/8/thumbnail.jpg",
        "images": [
            "https://cdn.dummyjson.com/product-images/8/1.jpg",
            "https://cdn.dummyjson.com/product-images/8/2.jpg",
            "https://cdn.dummyjson.com/product-images/8/3.jpg",
            "https://cdn.dummyjson.com/product-images/8/4.jpg",
            "https://cdn.dummyjson.com/product-images/8/thumbnail.jpg"
        ]
    },
    {
        "id": 9,
        "title": "Infinix INBOOK",
        "description": "Infinix Inbook X1 Ci3 10th 8GB 256GB 14 Win10 Grey – 1 Year Warranty",
        "price": 1099,
        "discountPercentage": 11.83,
        "rating": 4.54,
        "stock": 96,
        "brand": "Infinix",
        "category": "laptops",
        "thumbnail": "https://cdn.dummyjson.com/product-images/9/thumbnail.jpg",
        "images": [
            "https://cdn.dummyjson.com/product-images/9/1.jpg",
            "https://cdn.dummyjson.com/product-images/9/2.png",
            "https://cdn.dummyjson.com/product-images/9/3.png",
            "https://cdn.dummyjson.com/product-images/9/4.jpg",
            "https://cdn.dummyjson.com/product-images/9/thumbnail.jpg"
        ]
    },
    {
        "id": 10,
        "title": "HP Pavilion 15-DK1056WM",
        "description": "HP Pavilion 15-DK1056WM Gaming Laptop 10th Gen Core i5, 8GB, 256GB SSD, GTX 1650 4GB, Windows 10",
        "price": 1099,
        "discountPercentage": 6.18,
        "rating": 4.43,
        "stock": 89,
        "brand": "HP Pavilion",
        "category": "laptops",
        "thumbnail": "https://cdn.dummyjson.com/product-images/10/thumbnail.jpeg",
        "images": [
            "https://cdn.dummyjson.com/product-images/10/1.jpg",
            "https://cdn.dummyjson.com/product-images/10/2.jpg",
            "https://cdn.dummyjson.com/product-images/10/3.jpg",
            "https://cdn.dummyjson.com/product-images/10/thumbnail.jpeg"
        ]
    }
]

let users = [
    {
        "id": 1,
        "name": "Rahul Sharma",
        "age": 25,
        "email": "rahul@example.com",
        "city": "Hyderabad",
        "role": "Developer",
        "isActive": true
    },
    {
        "id": 2,
        "name": "Priya Reddy",
        "age": 28,
        "email": "priya@example.com",
        "city": "Bangalore",
        "role": "Designer",
        "isActive": true
    },
    {
        "id": 3,
        "name": "Arjun Kumar",
        "age": 23,
        "email": "arjun@example.com",
        "city": "Chennai",
        "role": "Tester",
        "isActive": false
    },
    {
        "id": 4,
        "name": "Sneha Patel",
        "age": 26,
        "email": "sneha@example.com",
        "city": "Mumbai",
        "role": "Manager",
        "isActive": true
    },
    {
        "id": 5,
        "name": "Vikram Singh",
        "age": 30,
        "email": "vikram@example.com",
        "city": "Delhi",
        "role": "Developer",
        "isActive": true
    },
    {
        "id": 6,
        "name": "Ananya Rao",
        "age": 24,
        "email": "ananya@example.com",
        "city": "Pune",
        "role": "Analyst",
        "isActive": false
    },
    {
        "id": 7,
        "name": "Karthik Reddy",
        "age": 27,
        "email": "karthik@example.com",
        "city": "Hyderabad",
        "role": "Designer",
        "isActive": true
    },
    {
        "id": 8,
        "name": "Meera Nair",
        "age": 29,
        "email": "meera@example.com",
        "city": "Kochi",
        "role": "HR",
        "isActive": true
    },
    {
        "id": 9,
        "name": "Aditya Verma",
        "age": 22,
        "email": "aditya@example.com",
        "city": "Jaipur",
        "role": "Tester",
        "isActive": false
    },
    {
        "id": 10,
        "name": "Pooja Desai",
        "age": 31,
        "email": "pooja@example.com",
        "city": "Ahmedabad",
        "role": "Manager",
        "isActive": true
    }
]

// let result = products.map((prod) => {
//     return prod.title
// })
// console.log(result)

// let result2 = products.map((prod) => prod.title)
// console.log(result2)

// let result = products.map((prod, index) => {
//     let discount = prod.price * prod.discountPercentage / 100

//     return {
//         name: prod.title,
//         originalPrice: prod.price,
//         discount,
//         finalPrice: prod.price - discount
//     }
// })

// console.log(result)


// it will return the array by applying the given condition to every element in the array
// it will return exact count and every element in the array
// the elemnts which not matches the condition will be returned as undefined
// let result = products.map((prod)=>{
//     if(prod.price > 500){
//         return {
//             name : prod.title,
//             price : prod.price
//         }
//     }
// })
// console.log(result)


// FILTER METHOD : 

// let result = products.filter((prod, index)=>{
//     return prod.price > 500 && prod.rating > 4.5
// })
// console.log(result)

// let result2 = products.filter((prod, index)=>prod.price > 500 && prod.rating > 4.5 )
// console.log(result2)


// COMBINATION map + filter

// let result = products.filter((prod, index) => {
//     return prod.price > 500 && prod.rating > 4.5
// }).map((res) => {
//     return {
//         title: res.title, price: res.price
//     }
// })
// console.log(result)

// let combined = result.map((res)=>{
//     return {
//         title : res.title, price: res.price
//     }
// })
// console.log(combined)



// REDUCE METHOD: it will convert an array with multiple elements into a single value

// let numberArray = [10, 20, 30, 40, 50, 60, 70, 80, 33, 54, 76, 87, 35, 67, 99]

// numberArray.reduce((accumulator, value)=>{
//     return accumulator+value
// },0)


// let result = numberArray.reduce((acc, val)=>{
//     return acc+val
// },1)
// console.log(result)

// let result = products.reduce((acc, prod) => {
//     return acc + prod.stock
// }, 0)

// console.log(result)



let result = users.find((user)=>{
     return user.age > 25
})
console.log(result)

let result2 = users.filter((user)=>{
     return user.age > 25
})
console.log(result2)

let result3 = users.findIndex((user)=>{
    return user.name == "Sneha Patel"
})
console.log(result3)

