// Feature 1: Dark and Light Mode

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
    }
});


// Feature 2: Contact Form Email Validation

const contactForm = document.querySelector("form");
const emailInput = document.getElementById("email");

contactForm.noValidate = true;

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        alert("Please enter your email address!");
        emailInput.focus();
    } else if (!emailPattern.test(email)) {
        alert("Please enter a valid email address!");
        emailInput.focus();
    } else if (!contactForm.reportValidity()) {
        return;
    } else {
        alert("Form validation successful!");
    }
});


// Feature 3: Back to Top Button

const backToTop = document.getElementById("backToTop");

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