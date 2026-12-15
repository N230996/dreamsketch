
// =====================================
// DREAMSKETCH - JAVASCRIPT
// =====================================


// 1. Welcome Alert

window.addEventListener("load", function () {
    alert("Welcome to Dreamsketch! Dream to Life....");
});


// 2. Time-Based Greeting

const tagline = document.querySelector(".header > p");

const hour = new Date().getHours();

if (tagline) {
    if (hour < 12) {
        tagline.textContent = "Good Morning! Dream to Life....";
    } else if (hour < 17) {
        tagline.textContent = "Good Afternoon! Dream to Life....";
    } else {
        tagline.textContent = "Good Evening! Dream to Life....";
    }
}


// 3. Automatic Copyright Year

const copyright = document.querySelector(".footer-bottom p");

if (copyright) {
    copyright.textContent =
        "© " + new Date().getFullYear() +
        " Dreamsketch. All Rights Reserved.";
}


// 4. Product Search

const searchInput = document.querySelector(
    '.topnav input[type="text"]'
);

const productCards = document.querySelectorAll(".product-card");

if (searchInput) {
    searchInput.addEventListener("input", function () {

        const searchValue = searchInput.value.toLowerCase();

        productCards.forEach(function (card) {

            const productName =
                card.querySelector("h3").textContent.toLowerCase();

            const imageName =
                card.querySelector("img").getAttribute("src").toLowerCase();

            if (
                productName.includes(searchValue) ||
                imageName.includes(searchValue)
            ) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });
    });
}


// 5. Add to Cart Counter

let cartCount = 0;

// Create cart display

const cartDisplay = document.createElement("span");

cartDisplay.textContent = "Cart: 0";
cartDisplay.style.cssText =
    "position:fixed;top:15px;right:15px;" +
    "background:#271118;color:white;padding:12px;" +
    "border-radius:5px;z-index:1000;";

document.body.appendChild(cartDisplay);


productCards.forEach(function (card) {

    const button = card.querySelector("button");

    button.addEventListener("click", function () {

        cartCount++;

        cartDisplay.textContent = "Cart: " + cartCount;

        const name = card.querySelector("h3").textContent;

        alert(name + " added to your cart!");

    });

});


// 6. Dark Mode / Light Mode

const themeButton = document.createElement("button");

themeButton.textContent = "Dark Mode";

themeButton.style.cssText =
    "position:fixed;bottom:25px;left:20px;" +
    "padding:12px;border:none;border-radius:5px;" +
    "background:#271118;color:white;cursor:pointer;";

document.body.appendChild(themeButton);

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeButton.textContent = "Light Mode";
    } else {
        themeButton.textContent = "Dark Mode";
    }

});


// 7. Back to Top Button

const topButton = document.createElement("button");

topButton.textContent = "↑";

topButton.style.cssText =
    "display:none;position:fixed;bottom:25px;right:25px;" +
    "width:45px;height:45px;border:none;border-radius:50%;" +
    "background:#271118;color:white;font-size:25px;" +
    "cursor:pointer;z-index:1000;";

document.body.appendChild(topButton);


window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});


topButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 8. Product Array and Objects

const products = [
    { name: "Marker Set", price: "$5 - $7" },
    { name: "Sketchbooks", price: "$5 - $7" },
    { name: "Art Kit", price: "$5 - $7" },
    { name: "Canvas", price: "$5 - $7" },
    { name: "Creative Set", price: "$5 - $7" },
    { name: "Drawing Set", price: "$5 - $7" },
    { name: "Paint Brushes", price: "$5 - $7" },
    { name: "Art Stand", price: "$5 - $7" }
];


// Display products in console

products.forEach(function (product) {
    console.log(
        "Product: " + product.name +
        " | Price: " + product.price
    );
});

console.log("Total Products: " + products.length);


// 9. Confirmation for External Links

const externalLinks = document.querySelectorAll(
    '.footer-section a[href^="http"]'
);

externalLinks.forEach(function (link) {

    link.addEventListener("click", function (event) {

        const confirmVisit = confirm(
            "Do you want to visit " + link.textContent + "?"
        );

        if (!confirmVisit) {
            event.preventDefault();
        }

    });

});


// 10. Correct Home Section ID

const homeSection = document.querySelector(
    'section[id="Home"]'
);

if (homeSection) {
    homeSection.id = "home";
}
