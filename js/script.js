// Mobile Menu
let menuBtn = document.getElementById("menuBtn");
let navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function() {
        navLinks.classList.toggle("show");
    });
}

// Live Search
let placeSearch = document.getElementById("placeSearch");
let placeCards = document.querySelectorAll(".place-card");

if (placeSearch) {
    placeSearch.addEventListener("input", function() {
        let searchText = placeSearch.value.toLowerCase();

        placeCards.forEach(function(card) {
            if (card.textContent.toLowerCase().includes(searchText)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
}

// Form Validation
let contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let message = document.getElementById("message").value.trim();
        let isValid = true;

        document.getElementById("nameError").textContent = "";
        document.getElementById("emailError").textContent = "";
        document.getElementById("messageError").textContent = "";
        document.getElementById("formMessage").textContent = "";

        if (name === "") {
            document.getElementById("nameError").textContent = "Please enter your name.";
            isValid = false;
        }

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            document.getElementById("emailError").textContent = "Please enter a valid email.";
            isValid = false;
        }

        if (message === "") {
            document.getElementById("messageError").textContent = "Please write your message.";
            isValid = false;
        }

        if (isValid) {
            document.getElementById("formMessage").textContent = "Your message was sent successfully!";
            contactForm.reset();
        }
    });
}
// Dark Mode
let darkBtn = document.createElement("button");
darkBtn.id = "darkBtn";
darkBtn.textContent = "🌙 Dark Mode";
document.querySelector("header").appendChild(darkBtn);

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

darkBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");
    let isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
});
