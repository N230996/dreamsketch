
// ============================================
// DREAMSKETCH - JAVASCRIPT
// Web Technologies Lab Task 1
// ============================================

// 1. TIME-BASED GREETING

const greeting = document.getElementById("greeting");

const currentHour = new Date().getHours();

if (currentHour < 12) {
    greeting.textContent = "Good Morning! Dream to Life....";
} else if (currentHour < 17) {
    greeting.textContent = "Good Afternoon! Dream to Life....";
} else {
    greeting.textContent = "Good Evening! Dream to Life....";
}

// 2. AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("current-year");

yearElement.textContent = new Date().getFullYear();

// 3. PRODUCT ARRAY OF OBJECTS

const products = [
    {
        name: "Marker Set",
        description: "Colourful markers for drawing and creative artwork.",
        price: 299,
        image: "Assets/marker set.jpg",
        category: "Drawing"
    },
    {
        name: "Sketchbook",
        description: "A perfect sketchbook for your daily artistic ideas.",
        price: 199,
        image: "Assets/sketchbooks.jpg",
        category: "Paper Supplies"
    },
    {
        name: "Art Kit",
        description: "A complete collection of essential art materials.",
        price: 499,
        image: "Assets/kit2.jpg",
        category: "Art Collection"
    },
    {
        name: "Canvas",
        description: "Quality canvas for painting and creative projects.",
        price: 249,
        image: "Assets/Canvas.jpg",
        category: "Painting"
    },
    {
        name: "Creative Set",
        description: "Creative supplies for beginners and artists.",
        price: 349,
        image: "Assets/set2.jpg",
        category: "Art Collection"
    },
    {
        name: "Drawing Set",
        description: "Drawing essentials to bring your ideas to life.",
        price: 299,
        image: "Assets/Set.jpg",
        category: "Drawing"
    },
    {
        name: "Paint Brushes",
        description: "Brushes for smooth and detailed painting.",
        price: 149,
        image: "Assets/paintbrushes.jpg",
        category: "Painting"
    },
    {
        name: "Art Stand",
        description: "A useful stand for displaying and supporting artwork.",
        price: 399,
        image: "Assets/stand2.jpg",
        category: "Accessories"
    }
];

// 4. GENERATE PRODUCT CARDS USING A LOOP

const productList = document.getElementById("product-list");

function displayProducts(productArray) {

    productList.innerHTML = "";

    productArray.forEach(function (product, index) {

        const card = document.createElement("article");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}"
                 alt="${product.name}"
                 loading="lazy">

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <div class="rating">
                ★★★★★
            </div>

            <p class="price">₹${product.price}</p>

            <button type="button" class="add-cart"
                    data-index="${index}">
                Add to Cart
            </button>
        `;

        productList.appendChild(card);

    });

    document.getElementById("no-products").hidden =
        productArray.length !== 0;
}

displayProducts(products);

// 5. ADD TO CART COUNTER

let cartCount = 0;

const cartDisplay = document.getElementById("cart-count");

const cartMessage = document.getElementById("cart-message");

productList.addEventListener("click", function (event) {

    if (event.target.classList.contains("add-cart")) {

        const productIndex = Number(event.target.dataset.index);

        const selectedProduct = products[productIndex];

        cartCount++;

        cartDisplay.textContent = cartCount;

        cartMessage.textContent =
            selectedProduct.name + " added to your cart!";

    }

});

// 6. PRODUCT SEARCH

const searchInput = document.getElementById("product-search");

searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(function (product) {

        return (
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue) ||
            product.description.toLowerCase().includes(searchValue)
        );

    });

    displayProducts(filteredProducts);

});

// 7. DARK AND LIGHT THEME TOGGLE

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeButton.textContent = "Light Mode";

    } else {

        themeButton.textContent = "Dark Mode";

    }

});

// 8. ENQUIRY FORM VALIDATION

const enquiryForm = document.getElementById("enquiry-form");

enquiryForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("customer-name").value.trim();

    const email = document.getElementById("customer-email").value.trim();

    const message = document.getElementById("customer-message").value.trim();

    const nameError = document.getElementById("name-error");

    const emailError = document.getElementById("email-error");

    const messageError = document.getElementById("message-error");

    const successMessage = document.getElementById("form-success");

    // Clear previous messages

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    // Name validation: at least 3 characters

    if (name.length < 3) {

        nameError.textContent =
            "Name must contain at least 3 characters.";

        isValid = false;

    }

    // Email validation

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        emailError.textContent =
            "Please enter a valid email address.";

        isValid = false;

    }

    // Message validation: at least 10 characters

    if (message.length < 10) {

        messageError.textContent =
            "Message must contain at least 10 characters.";

        isValid = false;

    }

    // Successful validation

    if (isValid) {

        successMessage.textContent =
            "Thank you, " + name +
            "! Your enquiry has been validated successfully.";

        enquiryForm.reset();

    }

});

// 9. BACK TO TOP BUTTON

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";

    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// 10. CONFIRM BEFORE OPENING EXTERNAL LINKS

const externalLinks = document.querySelectorAll(
    'a[target="_blank"]'
);

externalLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const confirmation = confirm(
            "Do you want to visit " + link.textContent + "?"
        );

        if (!confirmation) {

            event.preventDefault();

        }

    });

});

// 11. WELCOME ALERT

window.addEventListener("load", function () {

    alert("Welcome to Dreamsketch! Dream to Life....");

});

// 12. DISPLAY PRODUCT DETAILS IN CONSOLE

console.log("Welcome to Dreamsketch Product Collection");

products.forEach(function (product) {

    console.log(
        product.name +
        " | Price: ₹" + product.price +
        " | Category: " + product.category
    );

});

console.log("Total Products: " + products.length);
