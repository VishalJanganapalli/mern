// TOPICS:
// 1. Creating Elements – createElement()
// 2. Appending Elements – append(), appendChild()
// 3. Removing Elements – remove(), removeChild()
// 4. setAttribute()
// 5. removeAttribute()
// 6. Array of Objects
// 7. Creating Multiple Cards Dynamically
// 8. forEach() and map()


// createElement() is used to create new HTML elements dynamically using JavaScript.

// append() adds elements or text at the end of a parent element.
// appendChild() adds a Node inside a parent element.
// append():                                appendChild():         
// - Accepts elements and text.             - Accepts one Node.    
// - Can accept multiple arguments.         - Returns the appended Node.  
// - Returns undefined.      

// remove() directly removes an element from the DOM.
// removeChild() removes a child element through its parent element.

// setAttribute(name , value) is used to add a new HTML attribute or update an existing attribute.
// removeAttribute() removes an existing HTML attribute.
// ========================================================================================================


// let div = document.querySelector(".box")

// let heading = document.createElement("h2")
// heading.innerHTML = "THIS IS H2"

// we can add multiple things (elements, strings)
// let result = div.append(heading)
// console.log(result)

// it can only add one node, it returns the appended node
// let result = div.appendChild(heading)
// console.log(result)

// let para = document.createElement("p")
// para.innerHTML = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit, architecto!"

// let button1 = document.createElement("button")
// button1.innerHTML = "Readmore"

// let button2 = document.createElement("button")
// button2.innerHTML = "Readmore"

// div.appendChild(heading)
// div.appendChild(para)
// div.appendChild(button)

// let result = div.append(heading, para, button1, button2)
// console.log(result)

// ===============================================================

// button2.remove()   //direct way
// div.removeChild(button2)  //based on parent 

// ===============================================================

// let img = document.createElement("img")
// img.setAttribute("src", "../media/image.png")
// img.setAttribute("width", "300px")
// div.append(img)

// let button3 = document.createElement("button")
// button3.setAttribute("disabled", "")
// button3.innerHTML = "HELLO"

// button3.setAttribute("class", "btn3")
// div.append(button3)

// button3.removeAttribute("disabled")
// img.removeAttribute("width")

// let input = document.createElement("input")
// input.setAttribute("type", "password")
// input.setAttribute("placeholder", "enter name")
// div.append(input)

// ====================================================================

// let btn = document.querySelector(".toggleBtn")

// function toggleClass() {
//     let div2 = document.querySelector(".box2")
//     div2.classList.toggle("box")
// }

// ====================================================================

// let userInput = document.querySelector(".userInput").value
// console.log(userInput)


// ====================================================================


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



let mainDiv = document.querySelector(".main")
mainDiv.style.display = "flex"
mainDiv.style.flexWrap = "wrap"
mainDiv.style.justifyContent = "space-evenly"
mainDiv.style.gap = "15px"

// products.forEach((product)=>{
//     let card = document.createElement("div")
//     card.style.border = "2px solid red"
//     card.style.width = "250px"

//     let img = document.createElement("img")
//     img.setAttribute("src", product.images[0])

//     let heading = document.createElement("h3")
//     heading.innerHTML = product.title

//     let para = document.createElement("p")
//     para.innerHTML = product.description

//     let price = document.createElement("p")
//     price.innerHTML = product.price

//     card.append(img, heading, para, price)

//     mainDiv.append(card)
// })


products.forEach((product) => {
    let card = document.createElement("div")
    card.style.border = "2px solid red"
    card.style.width = "250px"
    card.innerHTML = `
         <img src=${product.images[0]}/>
         <h3 style="color:red">${product.title}</h3>
         <p class="para">${product.description}</p>
         <p>${product.price}</p>
    `
    mainDiv.append(card)
})