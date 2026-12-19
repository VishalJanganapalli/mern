


// 1. GET DATA FROM LOCAL STORAGE
// =====================================
let users = JSON.parse(localStorage.getItem("users")) || [];
const defaultProducts = [
    { id: 1, name: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops", price: 109.95, description: "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday", image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png" },
    { id: 2, name: "Mens Casual Premium Slim Fit T-Shirts", price: 22.3, description: "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, lightweight soft fabric for breathable and comfortable wearing.", image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png" },
    { id: 3, name: "Mens Cotton Jacket", price: 55.99, description: "Great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions and outdoor activities.", image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png" },
    { id: 4, name: "Mens Casual Slim Fit", price: 15.99, description: "Slim casual fit shirt. The color could vary slightly from the image due to screen settings.", image: "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png" },
    { id: 5, name: "John Hardy Women's Legends Naga Gold & Silver Dragon Station Chain Bracelet", price: 695, description: "From our Legends Collection, the Naga was inspired by the mythical water dragon that protects the ocean's pearl.", image: "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png" },
    { id: 6, name: "Solid Gold Petite Micropave", price: 168, description: "Satisfaction Guaranteed. Return or exchange any order within 30 days.", image: "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_t.png" },
    { id: 7, name: "White Gold Plated Princess", price: 9.99, description: "Classic created wedding engagement solitaire diamond promise ring for her.", image: "https://fakestoreapi.com/img/71YAIFU48IL._AC_UL640_QL65_ML3_t.png" },
    { id: 8, name: "Pierced Owl Rose Gold Plated Stainless Steel Double", price: 10.99, description: "Rose gold plated double flared tunnel plug earrings made with 316L stainless steel.", image: "https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_t.png" },
    { id: 9, name: "WD 2TB Elements Portable External Hard Drive - USB 3.0", price: 64, description: "USB 3.0 and USB 2.0 compatibility for fast data transfers and improved PC performance.", image: "https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_t.png" },
    { id: 10, name: "SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s", price: 109, description: "Easy upgrade for faster boot, application load and response with up to 535MB/s read speed.", image: "https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_t.png" },
    { id: 11, name: "Silicon Power 256GB SSD 3D NAND A55 SLC Cache", price: 109, description: "3D NAND flash delivers high transfer speeds and improved overall system performance.", image: "https://fakestoreapi.com/img/71kWymZ+c+L._AC_SX679_t.png" },
    { id: 12, name: "WD 4TB Gaming Drive Works with Playstation 4", price: 114, description: "Expand your PS4 gaming experience with a fast, easy setup and high capacity.", image: "https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_t.png" },
    { id: 13, name: "Acer SB220Q bi 21.5 inches Full HD IPS Monitor", price: 599, description: "21.5-inch Full HD 1920 x 1080 ultra-thin IPS display with a 75Hz refresh rate.", image: "https://fakestoreapi.com/img/81QpkIctqPL._AC_SX679_t.png" },
    { id: 14, name: "Samsung 49-Inch CHG90 Curved Gaming Monitor", price: 999.99, description: "49-inch super ultrawide 32:9 curved gaming monitor with 144Hz refresh rate and HDR.", image: "https://fakestoreapi.com/img/81Zt42ioCgL._AC_SX679_t.png" },
    { id: 15, name: "BIYLACLESEN Women's 3-in-1 Snowboard Jacket", price: 56.99, description: "Detachable fleece liner and adjustable hood provide warmth and versatility in cold weather.", image: "https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_t.png" },
    { id: 16, name: "Lock and Love Women's Faux Leather Moto Jacket", price: 29.95, description: "Faux leather moto jacket with removable hood, button waist detail and front pockets.", image: "https://fakestoreapi.com/img/81XH0e8fefL._AC_UY879_t.png" },
    { id: 17, name: "Rain Jacket Women Windbreaker Striped Raincoat", price: 39.99, description: "Lightweight hooded raincoat with adjustable waist and secure front and side pockets.", image: "https://fakestoreapi.com/img/71HblAHs5xL._AC_UY879_-2t.png" },
    { id: 18, name: "MBJ Women's Solid Short Sleeve Boat Neck V", price: 9.85, description: "Soft, lightweight stretch fabric with ribbed sleeves and neckline for comfortable everyday wear.", image: "https://fakestoreapi.com/img/71z3kpMAYsL._AC_UY879_t.png" },
    { id: 19, name: "Opna Women's Short Sleeve Moisture Shirt", price: 7.95, description: "Lightweight moisture-wicking fabric with a soft, breathable V-neck and feminine silhouette.", image: "https://fakestoreapi.com/img/51eg55uWmdL._AC_UX679_t.png" },
    { id: 20, name: "DANVOUY Womens T Shirt Casual Cotton Short", price: 12.99, description: "Casual short-sleeve cotton blend T-shirt with letter print and a flattering V-neck.", image: "https://fakestoreapi.com/img/61pHAEJ4NML._AC_UX679_t.png" }
];

let products = JSON.parse(localStorage.getItem("products"));
if (!Array.isArray(products) || products.length === 0) {
    products = defaultProducts;
    localStorage.setItem("products", JSON.stringify(products));
}
let cart = JSON.parse(localStorage.getItem("cart")) || [];



// 2. REGISTER FUNCTION
// =====================================
const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();
        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value;
        let confirmPassword = document.getElementById("confirmPassword").value;
        let isValid = true;
        // NAME VALIDATION
        if (name === "") {
            document.getElementById("nameError").textContent =
                "Name is required!";
            isValid = false;
        }
        else if (name.length < 3) {
            document.getElementById("nameError").textContent =
                "Name must contain at least 3 characters!";
            isValid = false;
        }
        else {
            document.getElementById("nameError").textContent = "";
        }
        // EMAIL VALIDATION
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "") {
            document.getElementById("emailError").textContent =
                "Email is required!";
            isValid = false;
        }
        else if (!emailPattern.test(email)) {
            document.getElementById("emailError").textContent =
                "Enter a valid email!";
            isValid = false;
        }
        else {
            document.getElementById("emailError").textContent = "";
        }
        // CHECK EXISTING EMAIL
        let existingUser = users.find(user =>
            user.email.toLowerCase() === email.toLowerCase()
        );
        if (email !== "" && emailPattern.test(email) && existingUser) {
            document.getElementById("emailError").textContent =
                "Email already registered!";
            isValid = false;
        }
        // PASSWORD VALIDATION
        if (password === "") {
            document.getElementById("passwordError").textContent =
                "Password is required!";
            isValid = false;
        }
        else if (password.length < 6) {
            document.getElementById("passwordError").textContent =
                "Password must contain at least 6 characters!";
            isValid = false;
        }
        else {
            document.getElementById("passwordError").textContent = "";
        }
        // CONFIRM PASSWORD VALIDATION
        if (confirmPassword === "") {
            document.getElementById("confirmPasswordError").textContent =
                "Please confirm your password!";
            isValid = false;
        }
        else if (password !== confirmPassword) {
            document.getElementById("confirmPasswordError").textContent =
                "Passwords do not match!";
            isValid = false;
        }
        else {
            document.getElementById("confirmPasswordError").textContent = "";
        }
        // REGISTER USER
        if (isValid) {
            let user = {
                id: Date.now(),
                name: name,
                email: email,
                password: password
            };
            users.push(user);
            localStorage.setItem("users", JSON.stringify(users));
            document.getElementById("message").textContent =
                "Registration successful!";
            document.getElementById("message").className = "success";
            registerForm.reset();
            setTimeout(function() {
                window.location.href = "login.html";
            }, 1000);
        }
    });
}



// 3. LOGIN FUNCTION
// =====================================
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();
        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value;
        let isValid = true;
        // EMAIL VALIDATION
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "") {
            document.getElementById("emailError").textContent =
                "Email is required!";
            isValid = false;
        }
        else if (!emailPattern.test(email)) {
            document.getElementById("emailError").textContent =
                "Enter a valid email!";
            isValid = false;
        }
        else {
            document.getElementById("emailError").textContent = "";
        }
        // PASSWORD VALIDATION
        if (password === "") {
            document.getElementById("passwordError").textContent =
                "Password is required!";
            isValid = false;
        }
        else {
            document.getElementById("passwordError").textContent = "";
        }
        // CHECK LOGIN DETAILS
        if (isValid) {
            let user = users.find(user =>
                user.email.toLowerCase() === email.toLowerCase() &&
                user.password === password
            );
            if (user) {
                localStorage.setItem("currentUser", user.email);
                document.getElementById("message").textContent =
                    "Login successful!";
                document.getElementById("message").className = "success";
                setTimeout(function() {
                    window.location.href = "products.html";
                }, 500);
            }
            else {
                document.getElementById("message").textContent =
                    "Invalid email or password!";
                document.getElementById("message").className = "error";
            }
        }
    });
}



// 4. LOGOUT FUNCTION
// =====================================
function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "login.html";
}



// 5. CHECK LOGIN
// =====================================
function checkLogin() {
    if (!localStorage.getItem("currentUser")) {
        window.location.href = "login.html";
    }
}



// 6. PRODUCT CRUD
// =====================================
const productForm = document.getElementById("productForm");
let editId = null;
if (productForm) {
    checkLogin();
    displayProducts();
    // ADD OR UPDATE PRODUCT
    productForm.addEventListener("submit", function(e) {
        e.preventDefault();
        let name = document.getElementById("productName").value.trim();
        let price = Number(document.getElementById("productPrice").value);
        let description = document.getElementById("productDescription").value.trim();
        // PRODUCT VALIDATION
        if (name === "" || description === "" ||
            !Number.isFinite(price) || price <= 0) {
            alert("Please enter valid product details!");
            return;
        }
        if (editId === null) {
            // CREATE PRODUCT
            let product = {
                id: Date.now(),
                name: name,
                price: price,
                description: description
            };
            products.push(product);
        }
        else {
            // UPDATE PRODUCT
            products = products.map(product => {
                if (product.id === editId) {
                    return {
                        id: editId,
                        name: name,
                        price: price,
                        description: description
                    };
                }
                return product;
            });
            editId = null;
            document.getElementById("saveBtn").textContent =
                "Add Product";
        }
        // SAVE PRODUCTS
        localStorage.setItem("products", JSON.stringify(products));
        productForm.reset();
        displayProducts();
    });
}



// 7. DISPLAY PRODUCTS
// =====================================
function displayProducts() {
    let productList = document.getElementById("productList");
    if (!productList) return;
    productList.innerHTML = "";
    products.forEach(product => {
        let div = document.createElement("div");
        div.className = "product";
        if (product.image) {
            let image = document.createElement("img");
            image.src = product.image;
            image.alt = product.name || product.title;
            image.style.cssText =
                "width:150px;height:150px;object-fit:contain;display:block;margin-bottom:10px;";
            div.appendChild(image);
        }
        let heading = document.createElement("h3");
        heading.textContent = product.name || product.title;
        let price = document.createElement("p");
        price.textContent = "Price: ₹" + product.price;
        let description = document.createElement("p");
        description.textContent = product.description;
        // EDIT BUTTON
        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit";
        editBtn.onclick = function() {
            editProduct(product.id);
        };
        // DELETE BUTTON
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";
        deleteBtn.onclick = function() {
            deleteProduct(product.id);
        };
        // ADD TO CART BUTTON
        let cartBtn = document.createElement("button");
        cartBtn.textContent = "Add to Cart";
        cartBtn.className = "cart";
        cartBtn.onclick = function() {
            addToCart(product.id);
        };
        div.append(
            heading,
            price,
            description,
            editBtn,
            deleteBtn,
            cartBtn
        );
        productList.appendChild(div);
    });
}



// 8. EDIT PRODUCT
// =====================================
function editProduct(id) {
    let product = products.find(product => product.id === id);
    if (!product) return;
    document.getElementById("productName").value = product.name || product.title;
    document.getElementById("productPrice").value = product.price;
    document.getElementById("productDescription").value =
        product.description;
    editId = id;
    document.getElementById("saveBtn").textContent =
        "Update Product";
}



// 9. DELETE PRODUCT
// =====================================
function deleteProduct(id) {
    if (confirm("Are you sure you want to delete this product?")) {
        products = products.filter(product => product.id !== id);
        localStorage.setItem("products", JSON.stringify(products));
        // Also remove deleted product from cart
        cart = cart.filter(item => item.id !== id);
        localStorage.setItem("cart", JSON.stringify(cart));
        displayProducts();
    }
}



// 10. ADD TO CART
// =====================================
function addToCart(id) {
    let product = products.find(product => product.id === id);
    if (!product) return;
    let existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity++;
    }
    else {
        cart.push({
            id: product.id,
            name: product.name || product.title,
            price: product.price,
            quantity: 1
        });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!");
}



// 11. DISPLAY CART
// =====================================
function displayCart() {
    let cartItems = document.getElementById("cartItems");
    if (!cartItems) return;
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach(item => {
        let div = document.createElement("div");
        div.className = "item";
        let heading = document.createElement("h3");
        heading.textContent = item.name;
        let price = document.createElement("p");
        price.textContent = "Price: ₹" + item.price;
        let quantity = document.createElement("p");
        quantity.textContent = "Quantity: " + item.quantity;
        let subtotal = document.createElement("p");
        subtotal.textContent =
            "Subtotal: ₹" + (item.price * item.quantity);
        // DECREASE BUTTON
        let decreaseBtn = document.createElement("button");
        decreaseBtn.textContent = "-";
        decreaseBtn.onclick = function() {
            changeQuantity(item.id, -1);
        };
        // INCREASE BUTTON
        let increaseBtn = document.createElement("button");
        increaseBtn.textContent = "+";
        increaseBtn.onclick = function() {
            changeQuantity(item.id, 1);
        };
        // REMOVE BUTTON
        let removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.className = "remove";
        removeBtn.onclick = function() {
            removeFromCart(item.id);
        };
        div.append(
            heading,
            price,
            quantity,
            subtotal,
            decreaseBtn,
            increaseBtn,
            removeBtn
        );
        cartItems.appendChild(div);
        total += item.price * item.quantity;
    });
    // DISPLAY TOTAL
    document.getElementById("total").textContent =
        "Total Amount: ₹" + total;
    // EMPTY CART MESSAGE
    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }
}



// 12. CHANGE CART QUANTITY
// =====================================
function changeQuantity(id, amount) {
    let item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += amount;
        if (item.quantity <= 0) {
            cart = cart.filter(item => item.id !== id);
        }
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}



// 13. REMOVE FROM CART
// =====================================
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}



// 14. CART PAGE
// =====================================
if (document.getElementById("cartItems")) {
    checkLogin();
    displayCart();
}