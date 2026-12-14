// DOM stands for Document Object Model.
// When a browser loads an HTML page, it converts the HTML document into a tree-like structure called the DOM tree.
// Where every element is a Node (Branch)

// TERMS  -  MEANINGS
// Document  -  Entire HTML document
// Element  -  HTML tag like h1, p, div
// Parent  -  Element containing another element
// Child  -  Element inside another element
// Sibling  -  Elements having the same parent
// Node  -  An item in the DOM tree, including elements and text

// Where do we use DOM?

// First : for selecting HTML elements using DOM. 
// getElementByClassName, getElemenetByTagName, getElemenetById, 
// querySelector, querySelectorAll

// Second : Changing HTML content
// innerText, innerHTML, textContent

// Third : Changing CSS using JavaScript


// using getElemenetById method
// let heading1 = document.getElementById("head1")
// console.log(heading1)

// using getElementByClassName method
// let heading1 = document.getElementsByClassName("head1")[0]
// console.log(heading1)

// using getElementByTagName method
// let heading1 = document.getElementsByTagName("h1")[0]
// console.log(heading1)

// using querySeletor method
// let heading1 = document.querySelector("h1")
// console.log(heading1)

// using querySeletorAll method
// let heading1 = document.querySelectorAll("h1")
// console.log(heading1)

// heading1.forEach((tag)=>{
//     console.log(tag)
// })

// ============================================================

// let para = document.querySelector(".para")

// para.innerText = "HII THIS IS USING innerText"
// para.textContent = "<h3>HII THIS IS USING textContent</h3>"
// para.innerHTML = "<h1>HII THIS IS <br/> USING innerHTML</h1>"

// console.log(para)

// let paragraphs = document.querySelectorAll(".para-content")
// paragraphs.forEach((para)=>{
//     para.innerHTML = "HELLO THIS IS FROM QUERY SELECTOR ALL"
// })

// let image = document.querySelector(".img")
// image.src = "../media/image.png"
// image.alt = "Mountains Image"
// image.width = 400
// image.height = 300


// ===========================================================

// let head1 = document.querySelector(".head1")
// head1.innerHTML = "HIII"
// head1.style.color = "red"
// head1.style.backgroundColor = "rgb(8, 111, 214)"

// let para = document.getElementById("para")
// para.innerHTML = "HIII"
// para.style.backgroundColor = "purple"


// ===========================================================
// adding classNames : 

// let head3 = document.querySelector("h3")
// head3.innerHTML = "Hii "
// head3.classList.add("head3")


// ===========================================================
// How to create elements using JS
// How to loop properties for the Array
// How to create and add functions
// CRUD APPLICATION + FILTRATIONS

// Storages - local and session
// ASYNCHRONOUS OPERATIONS  - callbacks, higher order function, async await, promises , try catch, Event Loops
// ES6 concepts - setTimeout, setInterval
// Therory - Debouncing, Throatling, EVent bubbling, Event Capturing




