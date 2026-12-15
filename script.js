// Dreamsketch - Web Technologies Lab Task 2
document.addEventListener("DOMContentLoaded", function () {
  const greeting = document.getElementById("greeting");
  const currentYear = document.getElementById("current-year");
  const themeToggle = document.getElementById("theme-toggle");
  const searchInput = document.getElementById("product-search");
  const searchMessage = document.getElementById("search-message");
  const cartCount = document.getElementById("cart-count");
  const cartMessage = document.getElementById("cart-message");
  const music = document.getElementById("backgroundMusic");
  const musicButton = document.getElementById("musicButton");
  const personaliseButton = document.getElementById("personalise-button");
  const personalMessage = document.getElementById("personal-message");
  const enquiryForm = document.getElementById("enquiry-form");

  // Date and greeting
  const hour = new Date().getHours();
  greeting.textContent = hour < 12 ? "Good morning, creative soul!" :
    hour < 18 ? "Good afternoon, creative soul!" : "Good evening, creative soul!";
  currentYear.textContent = new Date().getFullYear();

  // Welcome alert is triggered by a visitor action, not automatically on page load.
  const welcomeLink = document.querySelector('.brand[href="#home"]');
  if (welcomeLink) {
    welcomeLink.addEventListener("click", function () {
      // Keep navigation quiet after the first visit.
      personalMessage.textContent = "Welcome back to Dreamsketch. Dream to Life....";
    });
  }

  // Dark mode
  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeToggle.innerHTML = isDark
      ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  });

  // Cart counter
  let cartItems = 0;
  document.querySelectorAll(".add-cart").forEach(function (button) {
    button.addEventListener("click", function () {
      const productName = button.dataset.product || "Item";
      cartItems += 1;
      cartCount.textContent = cartItems;
      cartMessage.textContent = productName + " added to your demo cart.";
    });
  });

  // Search filters the visible product cards on the page.
  searchInput.addEventListener("input", function () {
    const query = searchInput.value.trim().toLowerCase();
    const cards = document.querySelectorAll(".product-card");
    let visibleCount = 0;
    cards.forEach(function (card) {
      const matches = card.textContent.toLowerCase().includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });
    searchMessage.textContent = query && visibleCount === 0
      ? "No products found. Try another search."
      : query ? visibleCount + " matching product(s) found." : "";
  });

  // Music button: browsers may block autoplay, so the visitor starts playback.
  musicButton.addEventListener("click", async function () {
    if (music.paused) {
      try {
        await music.play();
        musicButton.textContent = "Turn Music Off";
      } catch (error) {
        musicButton.textContent = "Music unavailable - add audio file";
        personalMessage.textContent = "Please add your music file to the audio folder to use this feature.";
      }
    } else {
      music.pause();
      musicButton.textContent = "Turn Music On";
    }
  });
  music.addEventListener("pause", function () {
    musicButton.textContent = "Turn Music On";
  });
  music.addEventListener("play", function () {
    musicButton.textContent = "Turn Music Off";
  });

  // Prompt: ask for a simple, non-sensitive preference and validate it.
  personaliseButton.addEventListener("click", function () {
    const visitorName = prompt("What should we call you?");
    if (visitorName === null) return;
    const cleanName = visitorName.trim();
    if (!cleanName) {
      alert("Please enter a name, or cancel to skip.");
      return;
    }
    personalMessage.textContent = "Welcome, " + cleanName + "! What will you create today?";
    alert("Lovely to meet you, " + cleanName + "!");
  });

  // Enquiry form: validate, then confirm the demo submission.
  enquiryForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("customer-name").value.trim();
    const email = document.getElementById("customer-email").value.trim();
    const message = document.getElementById("customer-message").value.trim();
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");
    const success = document.getElementById("form-success");

    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    success.textContent = "";

    let valid = true;
    if (!name) { nameError.textContent = "Please enter your name."; valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { emailError.textContent = "Please enter a valid email address."; valid = false; }
    if (!message) { messageError.textContent = "Please enter your message."; valid = false; }
    if (!valid) return;

    const proceed = confirm("Submit this demo enquiry for " + name + "?");
    if (!proceed) {
      success.textContent = "Your enquiry was not submitted.";
      return;
    }
    success.textContent = "Thank you, " + name + "! Your demo enquiry has been recorded on this page.";
    alert("Thank you for contacting Dreamsketch, " + name + "!");
    enquiryForm.reset();
  });
});

